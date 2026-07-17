export interface Certification {
  title: string;
  organization: string;
  date: string;
  credentialId?: string;
  verificationUrl?: string;
  image?: string;
}

export const certifications: Certification[] = [];
