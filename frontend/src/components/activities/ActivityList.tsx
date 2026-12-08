
import type { Activity } from '../../types/activity';
import ActivityCard from './ActivityCard';

interface ActivityListProps {
  activities: Activity[];
  limit?: number;
}

const ActivityList = ({ activities, limit }: ActivityListProps) => {
  const displayedActivities = limit !== undefined ? activities.slice(0, limit) : activities;

  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      {displayedActivities.map((activity, index) => (
        <ActivityCard
          key={activity.id}
          activity={activity}
          index={index}
        />
      ))}
    </div>
  );
};

export default ActivityList