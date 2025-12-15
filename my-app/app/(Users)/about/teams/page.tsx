// app/team/page.tsx
"use client";

import AntTable from "@/components/AntTable";

const Team = () => {
    return (
        <div>
            <AntTable />
            <h1>This is nested route of about</h1>
        </div>
    );
}

export default Team;