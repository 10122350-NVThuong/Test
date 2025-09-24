import React, { useState, useEffect } from "react";
import { Button, Input, Layout, Spin, Typography } from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import Pagination from "../components/pagination";
const { Content, Header, Footer } = Layout;

export default function Posts() {
  const navigate = useNavigate();
  const [pageIndex, setPageIndex] = useState(1);
  const [posts, setPosts] = useState([]);
  const [postsearch, setPostsearch] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [err, setError] = useState(null);

  useEffect(() => {
    async function loadPosts() {
      try {
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");

        if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);

        const result = await res.json();
        setPosts(result);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }
    loadPosts();
  }, []);

  const totalPages = Math.ceil(posts.length / 10);

  const handleClick = (id) => {
    navigate(`/${id}`);
  };

  useEffect(() => {
    if (!keyword.trim()) {
      setPostsearch([]);
      return;
    }
    const timeOut = setTimeout(() => {
      const filterPosts = posts.filter((p) =>
        p.title.toLowerCase().includes(keyword.toLowerCase())
      );
      setPostsearch(filterPosts);
    }, 200);
    return () => clearTimeout(timeOut);
  }, [keyword, posts]);

  if (loading) return <Spin fullscreen />;
  if (err) return <p>Lỗi: {err.message}</p>;

  return (
    <Layout>
      <Header
        style={{
          marginBottom: 50,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "center",
          height: "auto",
          padding: "16px",
          background: "#fff",
          position: "relative",
        }}
      >
        <Input.Search
          placeholder="Nhập tiêu đề bài viết"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ width: 300 }}
          allowClear
        />
        {keyword && (
          <div
            style={{
              width: 300,
              maxHeight: 300,
              overflowY: "auto",
              position: "absolute",
              top: 50,
              border: "1px solid #ddd",
              background: "#fff",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              zIndex: 1000,
            }}
          >
            {postsearch.length > 0 ? (
              postsearch.slice(0, 10).map((post) => (
                <div
                  key={post.id}
                  onClick={() => handleClick(post.id)}
                  style={{
                    padding: "8px 12px",
                    cursor: "pointer",
                    borderBottom: "1px solid #f0f0f0",
                  }}
                >
                  {post.title}
                </div>
              ))
            ) : (
              <div
                style={{
                  color: "#131313ff",
                  padding: "0 12px",
                  fontWeight: "bold",
                }}
              >
                Không tìm thấy bài viết
              </div>
            )}
          </div>
        )}
      </Header>
      <Content style={{ maxWidth: 600, margin: "0 auto" }}>
        <Pagination
          handleClick={handleClick}
          list={posts}
          pageIndex={pageIndex}
          pageSize={10}
        />

        <div
          style={{ display: "flex", justifyContent: "center", marginTop: 16 }}
        >
          <Button
            icon={<LeftOutlined />}
            disabled={pageIndex === 1}
            onClick={() => setPageIndex((prev) => Math.max(1, prev - 1))}
          />
          <Typography.Text style={{ margin: "0 12px" }}>
            {pageIndex} / {totalPages}
          </Typography.Text>
          <Button
            icon={<RightOutlined />}
            disabled={pageIndex === totalPages}
            onClick={() =>
              setPageIndex((prev) => Math.min(totalPages, prev + 1))
            }
          />
        </div>
      </Content>
      <Footer></Footer>
    </Layout>
  );
}
