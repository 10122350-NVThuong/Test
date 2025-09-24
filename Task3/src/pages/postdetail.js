import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Typography, List, Spin, Alert } from "antd";
const { Title, Paragraph, Text } = Typography;

export default function PostDetail() {
  const { id } = useParams();

  const [loading, setLoading] = useState(true);
  const [detail, setDetail] = useState({});
  const [comment, setComment] = useState([]);
  const [err, setError] = useState(null);

  useEffect(() => {
    async function fetchPostAndComments() {
      try {
        setLoading(true);
        setError(null);

        const [postRes, commentRes] = await Promise.all([
          fetch(`https://jsonplaceholder.typicode.com/posts/${id}`),
          fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`),
        ]);

        if (!postRes.ok || !commentRes.ok) {
          throw new Error("Lỗi khi tải dữ liệu");
        }

        const postData = await postRes.json();
        const commentData = await commentRes.json();

        setDetail(postData);
        setComment(commentData);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    }

    fetchPostAndComments();
  }, [id]);

  if (loading) return <Spin fullscreen />;
  if (err)
    return <Alert type="error" message={`Lỗi: ${err.message}`} showIcon />;

  return (
    <div style={{ maxWidth: 700, margin: "20px auto", padding: "0 16px" }}>
      <Card>
        <Title level={4}>{detail.title}</Title>
        <Paragraph>{detail.body}</Paragraph>
      </Card>
      <div>
        <Title level={4}>Bình luận: </Title>
        <List
          bordered
          dataSource={comment}
          renderItem={(item) => (
            <List.Item style={{ borderBottom: "1px solid #a29f9fff" }}>
              <div style={{ width: "100%" }}>
                <div style={{ display: "flex" }}>
                  <Text>{item.name}</Text>
                  <p style={{ margin: "0 10px" }}></p>
                  <Text type="secondary">{item.email}</Text>
                </div>
                <Text style={{ marginTop: 8, fontWeight: "bold" }}>
                  {item.body}
                </Text>
              </div>
            </List.Item>
          )}
        />
      </div>
    </div>
  );
}
