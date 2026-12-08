"use client";
import React, { useEffect, useState } from "react";
import "./OrderHistory.scss";
import OtherHistoryCard from "@/components/ui/order-history-card/OrderCard";
import { useTranslation } from "react-i18next";
import { $api } from "@/lib/api/client";

function OrderHistory() {
  const { t } = useTranslation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await $api.get("ordering/orders/");
        setData(response.data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading)
    return (
      <div className="otderhistory">
        <p className="loader"></p>
      </div>
    );

  if (error)
    return (
      <div className="otderhistory">
        <p className="profile-empty">{t("profile.account.error")}</p>
      </div>
    );

  return (
    <div className="otderhistory">
      <div className="orderhistorycards">
        {data.length === 0 ? (
          <p className="profile-empty">{t("orderHistory.empty")}</p>
        ) : (
          data.map((item) => <OtherHistoryCard key={item.id} item={item} />)
        )}
      </div>
    </div>
  );
}

export default OrderHistory;
