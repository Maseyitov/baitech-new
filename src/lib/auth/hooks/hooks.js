// hooks/mutations/useAuth.js
'use client';

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { authService } from "../api/api";
import { retryOnFailure } from "@/lib/api/retry";
import toast from "react-hot-toast";
import i18n from "@/locales/i18n";

const clearAuthStorage = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("accessToken");
  localStorage.removeItem("accesToken");
  localStorage.removeItem("acces_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("adminToken");
  localStorage.removeItem("adminRefreshToken");
  localStorage.removeItem("isAdmin");
  localStorage.removeItem("userRole");
  localStorage.removeItem("user");
};

export const useRegister = () => {
  return useMutation({
    mutationKey: ['register'],
    mutationFn: (formData) => authService.register(formData),
    onSuccess: () => {
      toast.success(i18n.t('authMessages.registered'));
    },
    onError: (error) => {
      const message = error.response?.data?.message || 
                     error.response?.data?.detail || 
                     i18n.t('authMessages.registerError');
      toast.error(message);
    }
  });
};

export const useVerifyRegistration = () => {
  const router = useRouter();
  
  return useMutation({
    mutationKey: ['verify-registration'],
    mutationFn: ({ email, otp }) => authService.verifyRegistration(email, otp),
    onSuccess: () => {
      toast.success(i18n.t('authMessages.emailConfirmed'));
      router.push('/');
    },
    onError: (error) => {
      const message = error.response?.data?.message || 
                     error.response?.data?.detail || 
                     i18n.t('authMessages.wrongCode');
      toast.error(message);
    }
  });
};

export const useResendActivationCode = () => {
  return useMutation({
    mutationKey: ['resend-activation-code'],
    mutationFn: ({email}) => authService.resendActivationCode(email),
    onSuccess: () => {
      toast.success(i18n.t('authMessages.codeResent'));
    },
    onError: (error) => {
      const message = error.response?.data?.message || 
                     error.response?.data?.detail || 
                     i18n.t('authMessages.codeError');
      toast.error(message);
    }
  });
};

export const useLogin = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationKey: ['login'],
    mutationFn: (credentials) => authService.login(credentials),
    onSuccess: (data) => {
      
      queryClient.clear();
      clearAuthStorage();
      
      if (data.user) {
        queryClient.setQueryData(['auth', 'user'], data.user);
        queryClient.setQueryData(['profile', 'me'], data.user);
      }

      const isAdmin = data.user?.role === 'admin' || 
                      data.role === 'admin' || 
                      data.user?.is_staff || 
                      data.user?.is_superuser;

      if (isAdmin) {
        localStorage.setItem('access_token', data.access);
        localStorage.setItem('accessToken', data.access);
        localStorage.setItem('refresh_token', data.refresh);
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('isAdmin', 'true');
        localStorage.setItem('userRole', data.user?.role || data.role || 'admin');
        localStorage.setItem('adminToken', data.access);
        localStorage.setItem('adminRefreshToken', data.refresh);
        
        toast.success(i18n.t('authMessages.welcome'));
        
        window.dispatchEvent(new Event('authChange'));
        
        router.push('/productss');
      } else {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminRefreshToken');
        localStorage.removeItem('isAdmin');
        localStorage.setItem('access_token', data.access);
        localStorage.setItem('accessToken', data.access);
        localStorage.setItem('refresh_token', data.refresh);
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('userRole', data.user?.role || 'user');
        
        toast.success(i18n.t('authMessages.loggedIn'));
        
        window.dispatchEvent(new Event('authChange'));
        
        router.push('/');
      }
    },
    onError: (error) => {
      const message = error.response?.data?.message || 
                     error.response?.data?.detail || 
                     i18n.t('authMessages.wrongLogin');
      toast.error(message);
    }
  });
};

export const useLogout = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationKey: ['logout'],
    mutationFn: authService.logout,
    onSuccess: () => {
      queryClient.clear();
      clearAuthStorage();
      Cookies.remove('access');
      Cookies.remove('refresh');
      
      window.dispatchEvent(new Event('authChange'));
      
      toast.success(i18n.t('authMessages.loggedOut'));
      router.push('/');
    },
    onError: (error) => {
      // Даже при ошибке logout делаем локальный выход
      queryClient.clear();
      clearAuthStorage();
      Cookies.remove('access');
      Cookies.remove('refresh');
      
      window.dispatchEvent(new Event('authChange'));
      
      router.push('/login');
    }
  });
};

export const usePasswordResetRequest = () => {
  return useMutation({
    mutationKey: ['password-reset-request'],
    mutationFn: ({ email }) => authService.passwordResetRequest(email),
    onSuccess: () => {
      toast.success(i18n.t('authMessages.resetSent'));
    },
    onError: (error) => {
      const message = error.response?.data?.message || 
                     error.response?.data?.detail || 
                     error.response?.data?.email || 
                     i18n.t('authMessages.sendError');
      toast.error(message);
    }
  });
};

export const usePasswordResetVerify = () => {
  return useMutation({
    mutationKey: ['password-reset-verify'],
    mutationFn: ({ email, otp }) => authService.passwordResetVerify(email, otp),
    onSuccess: () => {
      toast.success(i18n.t('authMessages.codeConfirmed'));
    },
    onError: (error) => {
      const message = error.response?.data?.message || 
                     error.response?.data?.detail || 
                     i18n.t('authMessages.wrongCode');
      toast.error(message);
    }
  });
};

export const usePasswordResetComplete = () => {
  const router = useRouter();
  
  return useMutation({
    mutationKey: ['password-reset-complete'],
    mutationFn: ({ new_password, confirm_password}) => 
      authService.passwordResetComplete(new_password, confirm_password),
    onSuccess: () => {
      toast.success(i18n.t('authMessages.passwordChanged'));
      router.push('/login');
    },
    onError: (error) => {
      const message = error.response?.data?.message || 
                     error.response?.data?.detail || 
                     i18n.t('authMessages.passwordError');
      toast.error(message);
    }
  });
};

export const useAllProfiles = () => {
  return useQuery({
    queryKey: ['profiles', 'all'],
    queryFn: authService.getAllProfiles,
  });
};

export const useMyProfile = (options = {}) => {
  return useQuery({
    queryKey: ['profile', 'me'],
    queryFn: authService.getMyProfile,
    enabled: options.enabled !== false, // ✅ Поддержка enabled
    retry: retryOnFailure,
    staleTime: 0,
  });
};

// Обновить профиль (полное обновление)
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.updateProfile,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['profile', 'me'] });
      toast.success(i18n.t('authMessages.profileUpdated'));
    },
    onError: (error) => {
      const errorMessage = 
        error?.response?.data?.message || 
        error?.response?.data?.detail ||
        i18n.t('authMessages.profileError');
      toast.error(errorMessage);
    }
  });
};

// Обновить профиль (частичное обновление)
export const usePatchProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.patchProfile,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['profile', 'me'] });
      toast.success(i18n.t('authMessages.profileUpdated'));
    },
    onError: (error) => {
      const errorMessage = 
        error?.response?.data?.message || 
        error?.response?.data?.detail ||
        i18n.t('authMessages.profileError');
      toast.error(errorMessage);
    }
  });
};

// Удалить пользователя (админ)
export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profiles', 'all'] });
      toast.success('Пользователь удален');
    },
    onError: (error) => {
      const errorMessage = 
        error?.response?.data?.message || 
        error?.response?.data?.detail ||
        'Ошибка удаления пользователя';
      toast.error(errorMessage);
    }
  });
};
