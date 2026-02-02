import styled from "styled-components";
import Navbar from "../components/Navbar";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import Batch from "../components/Batch";
import Footer from "../components/Footer";
import ProfileAll from "../components/ProfilesAll";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const Nav = styled.div``;

const Container = styled.section`
  padding: 40px 0 20px;
`;

const Wrapper = styled.div`
  width: min(1200px, 92vw);
  margin: 0 auto;
  padding: 24px;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border);
`;

const Text = styled.h1`
  margin: 0 0 18px 0;
  font-size: clamp(26px, 3vw, 38px);
`;

const SearchSection = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`;

const SearchBar = styled.div`
  background-color: #0f151d;
  border-radius: 999px;
  border: 1px solid var(--border);
  width: 100%;
  min-height: 48px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Input = styled.input`
  flex: 1;
  padding: 0 20px;
  font-size: 16px;
  background-color: transparent;
  border: none;
  color: var(--text);
  &:focus {
    outline: none;
  }
`;

const Icon = styled.div`
  color: var(--text);
  padding: 0 18px;
  height: 100%;
  display: flex;
  align-items: center;
  cursor: pointer;
`;

const SearchResult = styled.div`
  background-color: #0f151d;
  width: min(420px, 90vw);
  margin-top: 10px;
  border-radius: 14px;
  border: 1px solid var(--border);
  max-height: 240px;
  overflow-y: auto;
`;

const ResultItem = styled.p`
  padding: 8px 18px;
  cursor: pointer;
  font-size: 14px;
  color: var(--text);
  margin: 0;

  &:hover {
    background-color: rgba(255, 255, 255, 0.06);
  }
`;

const Filters = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-top: 16px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: #0f151d;
  color: var(--text);
`;

const ResultBar = styled.div`
  width: min(1200px, 92vw);
  margin: 18px auto 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  color: var(--muted);
  font-size: 14px;
`;

const ClearBtn = styled.button`
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text);
  padding: 8px 14px;
  border-radius: 999px;
  cursor: pointer;
`;

export default function Find() {
  const location = useLocation();
  const cat = location.pathname.split("/")[2];

  const [query, setQuery] = useState("");
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    branch: "All",
    batch: "All",
    sort: "name-asc",
  });

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const res = await axios.get("https://alumni-app-beryl.vercel.app/api/find");
        setProfiles(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfiles();
  }, []);

  useEffect(() => {
    if (cat) {
      setQuery(decodeURIComponent(cat));
    }
  }, [cat]);

  const companies = useMemo(() => {
    const list = profiles.map(p => p.company).filter(Boolean);
    return Array.from(new Set(list)).sort();
  }, [profiles]);

  const branches = useMemo(() => {
    const list = profiles.map(p => p.branch).filter(Boolean);
    return ["All", ...Array.from(new Set(list)).sort()];
  }, [profiles]);

  const batches = useMemo(() => {
    const list = profiles.map(p => p.passingYear).filter(Boolean);
    return ["All", ...Array.from(new Set(list)).sort()];
  }, [profiles]);

  const filtered = useMemo(() => {
    let list = profiles;

    if (query) {
      const q = query.toLowerCase();
      list = list.filter(p =>
        (p.company || "").toLowerCase().includes(q) ||
        (p.fullName || "").toLowerCase().includes(q)
      );
    }

    if (filters.branch !== "All") {
      list = list.filter(p => p.branch === filters.branch);
    }

    if (filters.batch !== "All") {
      list = list.filter(p => p.passingYear === filters.batch);
    }

    const sortKey = filters.sort;
    if (sortKey === "name-asc") {
      list = [...list].sort((a, b) => (a.fullName || "").localeCompare(b.fullName || ""));
    } else if (sortKey === "name-desc") {
      list = [...list].sort((a, b) => (b.fullName || "").localeCompare(a.fullName || ""));
    } else if (sortKey === "company-asc") {
      list = [...list].sort((a, b) => (a.company || "").localeCompare(b.company || ""));
    } else if (sortKey === "batch-desc") {
      list = [...list].sort((a, b) => (b.passingYear || "").localeCompare(a.passingYear || ""));
    } else if (sortKey === "batch-asc") {
      list = [...list].sort((a, b) => (a.passingYear || "").localeCompare(b.passingYear || ""));
    }

    return list;
  }, [profiles, query, filters]);

  const suggestions = useMemo(() => {
    if (!query) return [];
    const q = query.toLowerCase();
    return companies.filter(c => c.toLowerCase().includes(q)).slice(0, 6);
  }, [companies, query]);

  const handleClear = () => {
    setQuery("");
    setFilters({ branch: "All", batch: "All", sort: "name-asc" });
  };

  return (
    <Nav>
      <Navbar />

      <Container>
        <Wrapper>
          <Text>Search Alumni by Company</Text>
          <SearchSection>
            <div>
              <SearchBar>
                <Input
                  type="text"
                  placeholder="Search by company or name..."
                  autoComplete="off"
                  onChange={e => setQuery(e.target.value)}
                  value={query}
                />
                <Icon>
                  {query === "" ? (
                    <SearchIcon />
                  ) : (
                    <CloseIcon onClick={() => setQuery("")} />
                  )}
                </Icon>
              </SearchBar>
              {suggestions.length > 0 && (
                <SearchResult>
                  {suggestions.map((company, index) => (
                    <Link
                      to={`/find/${company}`}
                      style={{ textDecoration: "none" }}
                      key={index}
                    >
                      <ResultItem>{company}</ResultItem>
                    </Link>
                  ))}
                </SearchResult>
              )}
            </div>
          </SearchSection>

          <Filters>
            <Select
              value={filters.branch}
              onChange={e => setFilters(prev => ({ ...prev, branch: e.target.value }))}
            >
              {branches.map(branch => (
                <option key={branch} value={branch}>
                  {branch === "All" ? "All Branches" : branch}
                </option>
              ))}
            </Select>

            <Select
              value={filters.batch}
              onChange={e => setFilters(prev => ({ ...prev, batch: e.target.value }))}
            >
              {batches.map(batch => (
                <option key={batch} value={batch}>
                  {batch === "All" ? "All Batches" : batch}
                </option>
              ))}
            </Select>

            <Select
              value={filters.sort}
              onChange={e => setFilters(prev => ({ ...prev, sort: e.target.value }))}
            >
              <option value="name-asc">Name A-Z</option>
              <option value="name-desc">Name Z-A</option>
              <option value="company-asc">Company A-Z</option>
              <option value="batch-desc">Newest Batch</option>
              <option value="batch-asc">Oldest Batch</option>
            </Select>

            <ClearBtn onClick={handleClear}>Clear Filters</ClearBtn>
          </Filters>
        </Wrapper>
      </Container>

      <ResultBar>
        <div>Showing {filtered.length} alumni profiles</div>
      </ResultBar>

      <ProfileAll
        profiles={filtered}
        loading={loading}
        emptyMessage="No alumni match your filters. Try clearing them."
      />

      <Batch />
      <Footer />
    </Nav>
  );
}
