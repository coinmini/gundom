export interface GundamBasicInfo {
  id: string;
  name: string;
  series: string;
  imagePlaceholder: string; // URL for list view
  accentColor: string;
}

export interface GundamDetailData {
  story: string;
  specs: {
    height: string;
    weight: string;
    powerSource: string;
    armor: string;
  };
  pilot: string;
  armaments: string[];
}
