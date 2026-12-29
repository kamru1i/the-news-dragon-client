import React from "react";
import { Badge, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaRegBookmark, FaTrashAlt } from "react-icons/fa";
import { useBookmarks } from "../../Contexts/BookmarksProvider";
import NewsCard from "../Home/NewsCard/NewsCard";

const Bookmarks = () => {
  const { bookmarks, clearBookmarks } = useBookmarks();

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
        <div className="d-flex align-items-center gap-2">
          <h4 className="mb-0 fw-bold">Saved Articles</h4>
          <Badge bg="danger" pill>
            {bookmarks.length}
          </Badge>
        </div>
        {bookmarks.length > 0 && (
          <Button
            variant="outline-secondary"
            size="sm"
            onClick={clearBookmarks}
          >
            <FaTrashAlt className="me-1" />
            Clear All
          </Button>
        )}
      </div>

      {bookmarks.length === 0 ? (
        <Card className="p-5 text-center bg-body-tertiary border">
          <FaRegBookmark
            className="text-secondary mx-auto mb-3"
            style={{ fontSize: "2.25rem" }}
          />
          <h5 className="mb-2">No saved articles yet</h5>
          <p className="text-secondary small mb-3">
            Click the bookmark icon on any story to save it here for later
            reading.
          </p>
          <div>
            <Button as={Link} to="/category/0" variant="danger" size="sm">
              Browse News Feed
            </Button>
          </div>
        </Card>
      ) : (
        bookmarks.map((news) => <NewsCard key={news._id} news={news} />)
      )}
    </div>
  );
};

export default Bookmarks;
