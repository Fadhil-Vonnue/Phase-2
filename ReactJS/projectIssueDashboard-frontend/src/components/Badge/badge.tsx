import "./badge.css";
function Badge({
    className,
    badgeName,
}: {
    className: "Low" | "Medium" | "High";
    badgeName: string;
}) {
    return (
        <>
            <div className={`${className.toLowerCase()}Badge`}>{badgeName}</div>
        </>
    );
}

export default Badge;
