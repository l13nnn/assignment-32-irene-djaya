"use client";

import React, { useEffect, useState } from "react";
import { Table, Button, Skeleton, message } from "antd";

const API_URL = "/api/students";

export default function StudentsClientPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const json = await res.json();
      console.log("Fetched data:", json);
      setData(json.body.data);
      message.success("Data fetched successfully!");
    } catch (err) {
      console.error("Fetch error:", err);
      message.error(`Failed to fetch data: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Nis",
      dataIndex: "nis",
      key: "nis",
    },
    {
      title: "Major",
      dataIndex: "major",
      key: "major",
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Button type="primary" onClick={fetchData} style={{ marginBottom: 16 }}>
        Refresh
      </Button>

      {loading ? (
        <Skeleton active paragraph={{ rows: 6 }} />
      ) : (
        <Table
          dataSource={data}
          columns={columns}
          rowKey="id"
          pagination={false}
        />
      )}
    </div>
  );
}