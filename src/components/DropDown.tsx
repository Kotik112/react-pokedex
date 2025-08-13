import React from "react";

interface DropDownProps {
    onLimitChange: (limit: number) => void;
}

export const DropDown = ({ onLimitChange }: DropDownProps) => {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newLimit = parseInt(e.target.value, 10);
        onLimitChange(newLimit);
    }

    return (
        <select onChange={handleChange}>
            <option value="20">20</option>
            <option value="40">40</option>
            <option value="60">60</option>
            <option value="80">80</option>
            <option value="100">100</option>
        </select>
    )
}