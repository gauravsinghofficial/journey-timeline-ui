import { journeyData } from "../data/journeyData";
import JourneyBlock from "./JourneyBlock";

const JourneyTimeline = () => {
  return (
    <div className="timeline-container">
      <div className="timeline-road" />

      <div className="timeline-items">
        {journeyData.map((item, index) => {
          const isLeft = index % 2 === 0;
          return (
            <div
              className={`timeline-row ${isLeft ? "left" : "right"}`}
              key={index}
            >
              <div className="timeline-left">
                {isLeft && <JourneyBlock data={item} index={index} />}
              </div>
              <div className="timeline-center"></div>
              <div className="timeline-right">
                {!isLeft && <JourneyBlock data={item} index={index} />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default JourneyTimeline;
