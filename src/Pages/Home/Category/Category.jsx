import React, { useEffect, useState } from "react";
import {
  Badge,
  Button,
  Card,
  Col,
  Form,
  InputGroup,
  Pagination,
  Row,
} from "react-bootstrap";
import { useLoaderData, useParams } from "react-router-dom";
import { FaSearch, FaTimes } from "react-icons/fa";
import NewsCard from "../NewsCard/NewsCard";
import { fetchCategories, fetchCategoryNews } from "../../../config/api";

const PAGE_LIMIT = 6;

const normalizeResponse = (payload) => {
  if (Array.isArray(payload)) {
    return {
      data: payload,
      pagination: {
        total: payload.length,
        page: 1,
        limit: payload.length || PAGE_LIMIT,
        totalPages: 1,
      },
    };
  }
  if (payload && Array.isArray(payload.data) && payload.pagination) {
    return payload;
  }
  return {
    data: [],
    pagination: { total: 0, page: 1, limit: PAGE_LIMIT, totalPages: 1 },
  };
};

const SkeletonCard = () => (
  <Card className="mb-4">
    <Card.Header className="d-flex gap-2 align-items-center">
      <div
        className="skeleton-line rounded-circle"
        style={{ width: "40px", height: "40px" }}
      />
      <div className="flex-grow-1">
        <div className="skeleton-line mb-2" style={{ width: "35%" }} />
        <div className="skeleton-line" style={{ width: "22%" }} />
      </div>
    </Card.Header>
    <Card.Body>
      <div className="skeleton-line mb-3" style={{ width: "85%", height: "1.2rem" }} />
      <div className="skeleton-block mb-3" />
      <div className="skeleton-line mb-2" style={{ width: "100%" }} />
      <div className="skeleton-line" style={{ width: "70%" }} />
    </Card.Body>
  </Card>
);

const Category = () => {
  const { id = "0" } = useParams();
  const initialPayload = useLoaderData();
  const initial = normalizeResponse(initialPayload);

  const [articles, setArticles] = useState(initial.data);
  const [pagination, setPagination] = useState(initial.pagination);
  const [categoryName, setCategoryName] = useState("All News");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [sort, setSort] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchCategories()
      .then((cats) => {
        if (!active || !Array.isArray(cats)) return;
        const match = cats.find((c) => String(c.id) === String(id));
        setCategoryName(match ? match.name : "News Feed");
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [id]);

  // Reset controls when switching categories
  useEffect(() => {
    const next = normalizeResponse(initialPayload);
    setArticles(next.data);
    setPagination(next.pagination);
    setSearchInput("");
    setDebouncedQuery("");
    setSort("");
    setFilter("all");
    setPage(1);
    setError("");
  }, [id, initialPayload]);

  // Debounce search text
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
      setPage(1);
    }, 280);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Fetch from upgraded backend when filters, sort, search, or page change
  useEffect(() => {
    const isDefaultView =
      !debouncedQuery && !sort && filter === "all" && page === 1;
    if (isDefaultView) {
      const next = normalizeResponse(initialPayload);
      setArticles(next.data);
      setPagination(next.pagination);
      setLoading(false);
      return undefined;
    }

    let active = true;
    setLoading(true);
    setError("");

    fetchCategoryNews(id, {
      q: debouncedQuery,
      sort,
      trending: filter === "trending",
      pick: filter === "pick",
      page,
      limit: PAGE_LIMIT,
    })
      .then((payload) => {
        if (!active) return;
        const normalized = normalizeResponse(payload);
        setArticles(normalized.data);
        setPagination(normalized.pagination);
      })
      .catch((err) => {
        if (!active) return;
        setError(err?.message || "Failed to load news articles.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, debouncedQuery, sort, filter, page, initialPayload]);

  const handleReset = () => {
    setSearchInput("");
    setDebouncedQuery("");
    setSort("");
    setFilter("all");
    setPage(1);
  };

  const handlePageChange = (targetPage) => {
    if (targetPage === page || targetPage < 1 || targetPage > pagination.totalPages) {
      return;
    }
    setPage(targetPage);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
        <h4 className="mb-0 fw-bold">{categoryName}</h4>
        <Badge bg="secondary" pill>
          {pagination.total} {pagination.total === 1 ? "article" : "articles"}
        </Badge>
      </div>

      <Card className="p-3 mb-4 bg-body-tertiary border">
        <Row className="g-2 align-items-center">
          <Col md={7}>
            <InputGroup size="sm">
              <InputGroup.Text>
                <FaSearch />
              </InputGroup.Text>
              <Form.Control
                type="search"
                placeholder="Search headlines, topics, or authors..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                aria-label="Search articles"
              />
              {searchInput && (
                <Button
                  variant="outline-secondary"
                  onClick={() => setSearchInput("")}
                  aria-label="Clear search"
                >
                  <FaTimes />
                </Button>
              )}
            </InputGroup>
          </Col>
          <Col md={5}>
            <Form.Select
              size="sm"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              aria-label="Sort articles"
            >
              <option value="">Sort: Default</option>
              <option value="views">Most Viewed</option>
              <option value="rating">Top Rated</option>
              <option value="latest">Latest Published</option>
            </Form.Select>
          </Col>
        </Row>

        <div className="d-flex flex-wrap gap-2 mt-2 align-items-center">
          {[
            { key: "all", label: "All" },
            { key: "trending", label: "Trending" },
            { key: "pick", label: "Today's Pick" },
          ].map((opt) => (
            <Button
              key={opt.key}
              size="sm"
              variant={filter === opt.key ? "danger" : "outline-secondary"}
              onClick={() => {
                setFilter(opt.key);
                setPage(1);
              }}
            >
              {opt.label}
            </Button>
          ))}
          {(searchInput || sort || filter !== "all") && (
            <Button
              size="sm"
              variant="link"
              className="text-danger text-decoration-none ms-auto p-0"
              onClick={handleReset}
            >
              Reset
            </Button>
          )}
        </div>
      </Card>

      {error && (
        <Card className="p-4 text-center border-danger mb-4">
          <p className="text-danger mb-2">{error}</p>
          <Button size="sm" variant="outline-danger" onClick={handleReset}>
            Retry
          </Button>
        </Card>
      )}

      {loading ? (
        <>
          <SkeletonCard />
          <SkeletonCard />
        </>
      ) : articles.length === 0 ? (
        <Card className="p-4 text-center bg-body-tertiary border mb-4">
          <h5 className="mb-2">No matching articles found</h5>
          <p className="text-secondary small mb-3">
            Try adjusting your search keywords or clearing active filters.
          </p>
          <div>
            <Button size="sm" variant="danger" onClick={handleReset}>
              Reset Filters
            </Button>
          </div>
        </Card>
      ) : (
        articles.map((news) => <NewsCard key={news._id} news={news} />)
      )}

      {!loading && pagination.totalPages > 1 && (
        <div className="d-flex justify-content-center my-4">
          <Pagination>
            <Pagination.Prev
              disabled={page <= 1}
              onClick={() => handlePageChange(page - 1)}
            />
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
              (num) => (
                <Pagination.Item
                  key={num}
                  active={num === page}
                  onClick={() => handlePageChange(num)}
                >
                  {num}
                </Pagination.Item>
              )
            )}
            <Pagination.Next
              disabled={page >= pagination.totalPages}
              onClick={() => handlePageChange(page + 1)}
            />
          </Pagination>
        </div>
      )}
    </div>
  );
};

export default Category;
