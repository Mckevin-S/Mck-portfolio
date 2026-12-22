export type Stat = {
  label: string;
  value: string;
};

export type Profile = {
  name: string;
  firstName: string;
  role: string;
  tagline: string;
  intro: string;
  bio: string;
  location: string;
  email: string;
  stats: Stat[];
};
