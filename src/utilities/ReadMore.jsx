import { useState } from "react";

const ReadMore = ({ text, limit = 220 }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const toggleText = (e) => {
        e.stopPropagation();
        setIsExpanded(!isExpanded)
    };

    return (
        <div className="text-gray-700 leading-relaxed">
            <span>
                {isExpanded ? text : text.slice(0, limit)}
                {text.length > limit && !isExpanded && "…"}
            </span>

            {text.length > limit && (
                <button
                    onClick={(e)=>toggleText(e)}
                    className="ml-2 text-blue-600 hover:underline font-medium"
                >
                    {isExpanded ? "See Less" : "See More"}
                </button>
            )}
        </div>
    );
};

export default ReadMore;