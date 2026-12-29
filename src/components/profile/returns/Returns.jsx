"use client";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { $api } from "@/lib/api/client";
import "./Returns.scss";
import ReturnHistoryCard from "../../ui/return-card/ReturnCard";

export function Returns() {
  const { t } = useTranslation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReturns = async () => {
      try {
        const response = await $api.get("api/returns/requests/");
        setData(response.data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReturns();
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
        <p className="profile-empty">{t("returns.error")}</p>
      </div>
    );

  return (
    <div className="otderhistory">
      <div className="orderhistorycards">
        {data.length === 0 ? (
          <p className="profile-empty">{t("returns.empty")}</p>
        ) : (
          data.map((item) => <ReturnHistoryCard item={item} key={item.id} />)
        )}
      </div>
    </div>
  );
}
