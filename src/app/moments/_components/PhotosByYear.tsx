import { groupMomentsByYear, type MomentMeta } from '@/loaders/moments-loader';
import PhotoGrid from './PhotoGrid';

export default function YearGroups({ photos }: { photos: MomentMeta[] }) {
  if (photos.length === 0) return <p className="g-label">No photos yet.</p>;

  return groupMomentsByYear(photos).map((group, index) => (
    <div key={index} className="mb-14">
      <h3 className="g-label mb-6 uppercase">{group.year || 'No Data'}</h3>
      <PhotoGrid photos={group.moments} />
    </div>
  ));
}
