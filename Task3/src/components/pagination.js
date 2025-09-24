import React from "react";
import { Card, Empty } from "antd";

export default function Pagination({
  list = [],
  pageIndex = 1,
  pageSize = 10,
  handleClick,
}) {
  const start = (pageIndex - 1) * pageSize;
  const end = start + pageSize;
  const items = list.slice(start, end);

  if (items.length === 0) {
    return <Empty description="Không có dữ liệu" />;
  }

  return (
    <div>
      {items.map((item) => (
        <Card
          style={{
            borderRadius: 0,
            borderBottom: "1px solid #2b2929ff",
          }}
          key={item.id}
          size="small"
          hoverable
          className="cursor-pointer"
          onClick={() => handleClick(item.id)}
        >
          {item.title}
        </Card>
      ))}
    </div>
  );
}
