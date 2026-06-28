/** Types matching the Courtside backend `/users` API response. */

export interface CourtsideAvatar {
  path: string;
  id: string | null;
}

export interface CourtsideTeam {
  id: string;
  name: string;
  organization_id: string;
  activity_id: string;
  level: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  created_by: string | null;
  updated_by: string | null;
  pivot: {
    user_id: string;
    team_id: string;
    jersey_number: string | null;
  };
}

export interface CourtsideActivity {
  id: string;
  name: string;
  image: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CourtsideTag {
  id: string;
  name: string;
}

export interface CourtsideContactInfo {
  id: string | null;
  name: string | null;
  type: string[] | null;
  email: string | null;
  phone_number: string | null;
  relationship: string | null;
}

export interface CourtsideConnect {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  avatar: CourtsideAvatar;
  is_active: boolean;
  settings: Record<string, unknown> | unknown[];
  contact: CourtsideContactInfo;
  user_id: string;
  phoneNumber: string | null;
}

export interface CourtsideAddress {
  state: string | null;
  country: string | null;
  pincode: string | null;
  address_line_1: string | null;
  address_line_2: string | null;
}

export interface CourtsideOtherDetails {
  social: {
    twitter: string | null;
    facebook: string | null;
    linkedin: string | null;
    instagram: string | null;
  };
  connect: {
    email: string;
    country: string | null;
    dialCode: string;
    connectType: string[];
    connectname: string;
    connectphone: string;
    relationship: string;
    receiveAutomatedReports: boolean;
  }[];
  contact: {
    dialCode: string;
    countryCode: string | null;
    phoneNumber: string;
    home_address: CourtsideAddress;
    current_address: CourtsideAddress;
  };
  general: {
    year: string | null;
    allergy: string | null;
    tag_ids: string[];
    jerseyNo: string | null;
  };
  organization: {
    start_date: string | null;
    contract_expiry: string | null;
  };
}

export interface CourtsideUser {
  id: string;
  first_name: string;
  middle_name: string;
  last_name: string;
  full_name: string;
  dob: string;
  gender: string;
  email: string;
  email_verified_at: string | null;
  avatar: CourtsideAvatar;
  phoneNumber: string | null;
  organization_user_id: string;
  user_designation: string;
  user_designation_id: string;
  user_type: string;
  is_active: boolean;
  otherDetails: CourtsideOtherDetails;
  config: unknown[];
  teams: CourtsideTeam[];
  activities: CourtsideActivity[];
  positions: unknown[];
  is_active_organization: boolean;
  at_organization: unknown | null;
  jersey_number: string | null;
  tags: CourtsideTag[];
  connects: CourtsideConnect[];
  childrens: unknown[];
  pending_approvals: unknown[];
  scope: string[];
}
