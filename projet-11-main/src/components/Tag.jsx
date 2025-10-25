import "../styles/components/_tag.scss";

function Tag({tags}) {
  return (
    <div className="tag-container">
        { tags.map((tag, index) => (
            <span className="tag" key={index}>{tag}</span>
        ))}
    </div>
  );
}

export default Tag;
