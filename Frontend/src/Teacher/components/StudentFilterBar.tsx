
type Filters = {
  search: string;
  status?: string;
  sort?: string;
  page?: number;
};

type Props = {
  filters: Filters;
  setFilters: (f: Filters) => void;
};

const StudentFilterBar = ({ filters, setFilters }: Props) => {
  return (
    <div className="flex gap-3 flex-wrap mb-4">

      {/* SEARCH */}
      <input
        placeholder="Search student..."
        className="border p-2"
        onChange={(e) =>
          setFilters({ ...filters, search: e.target.value, page: 1 })
        }
      />

      {/* STATUS */}
      <select
        onChange={(e) =>
          setFilters({ ...filters, status: e.target.value, page: 1 })
        }
      >
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="completed">Completed</option>
      </select>

      {/* SORT */}
      <select
        onChange={(e) =>
          setFilters({ ...filters, sort: e.target.value })
        }
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="progress">Progress</option>
      </select>

    </div>
  );
};

export default StudentFilterBar;