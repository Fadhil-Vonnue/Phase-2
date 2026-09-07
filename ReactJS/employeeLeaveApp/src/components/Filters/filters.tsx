import "./Filters.css";
function Filters({
    filterValues,
    setFilterValues,
}: {
    filterValues: {
        searchTerm: string;
        searchStatus: string;
        searchType: string;
        page: number;
    };
    setFilterValues: (args: {
        searchTerm: string;
        searchStatus: string;
        searchType: string;
        page: number;
    }) => void;
}) {
    return (
        <>
            <div className="filtersBox">
                <div className="filterSearchBox">
                    <div className="searchImg">
                        <img width={25} src="./src/assets/search.svg" alt="" />
                    </div>
                    <input
                        onChange={(e) =>
                            setFilterValues({
                                ...filterValues,
                                searchTerm: e.currentTarget.value,
                                page: 1,
                            })
                        }
                        value={filterValues.searchTerm}
                        placeholder="Search leave reason...."
                        className="filterSearch"
                        type="text"
                    />
                </div>
                <select
                    onChange={(e) =>
                        setFilterValues({
                            ...filterValues,
                            searchStatus: e.currentTarget.value,
                        })
                    }
                    value={filterValues.searchStatus}
                    name="statusFilter"
                    id="statusFilter"
                >
                    <option value="">All Status</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                </select>
                <select
                    onChange={(e) =>
                        setFilterValues({
                            ...filterValues,
                            searchType: e.currentTarget.value,
                        })
                    }
                    value={filterValues.searchType}
                    name="statusFilter"
                    id="statusFilter"
                >
                    <option value="">All Leave Types</option>
                    <option value="ANNUAL LEAVE">Annual Leave</option>
                    <option value="SICK LEAVE">Sick Leave</option>
                    <option value="STUDY LEAVE">Study Leave</option>
                </select>
            </div>
        </>
    );
}

export default Filters;
