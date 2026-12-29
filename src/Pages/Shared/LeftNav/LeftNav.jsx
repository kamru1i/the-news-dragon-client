import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { fetchCategories } from "../../../config/api";

const LeftNav = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    fetchCategories()
      .then((data) => {
        if (isMounted && Array.isArray(data)) {
          setCategories(data);
        }
      })
      .catch(() => {
        if (isMounted) {
          setCategories([]);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="mb-4">
      <h4 className="mb-3">All Categories</h4>
      <div className="d-flex flex-column gap-1">
        {loading
          ? Array.from({ length: 8 }, (_, idx) => (
              <div
                key={idx}
                className="skeleton-line my-1"
                style={{ width: `${65 + (idx % 3) * 12}%` }}
              />
            ))
          : categories.map((category) => (
              <NavLink
                key={category.id}
                to={`/category/${category.id}`}
                className={({ isActive }) =>
                  `category-link${isActive ? " active" : ""}`
                }
              >
                {category.name}
              </NavLink>
            ))}
      </div>
    </div>
  );
};

export default LeftNav;
