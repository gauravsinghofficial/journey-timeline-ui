const JourneyBlock = ({ data, index }) => {
  return (
    <div className="timeline-card">
      {/* STEP BADGE */}
      <span className="step-badge">{index + 1}</span>

      {/* FLAG ICON */}
      <img src={data.icon} alt="flag" className="flag-icon" />

      <h3>{data.title}</h3>
      <p>{data.description}</p>

      <div className="skills">
        <strong>Skills:</strong>
        {data.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </div>
  );
};

export default JourneyBlock;
