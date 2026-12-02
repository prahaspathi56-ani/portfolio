/**
 * Editable portfolio configuration & external link placeholders.
 * Leave project/certificate/photo URLs empty ("") until real links or assets are ready.
 * The UI only renders live external buttons when non-empty valid URLs are provided.
 */
export const siteConfig = {
  brand: {
    monogram: 'PRAHASPATHI.VS',
    universeTitle: 'THE DIGITAL UNIVERSE OF PRAHASPATHI',
    resumePath: '/resume.pdf',
    profilePhotoUrl: '', // Optional: e.g. '/images/profile.jpg'
  },
  social: {
    email: 'kit28.24bad114@gmail.com',
    phone: '9345665023',
    location: 'Karur, Tamil Nadu, India',
    githubHandle: 'prahaspathi56-ani',
    githubUrl: 'https://github.com/prahaspathi56-ani',
    linkedinHandle: 'prahaspathi22',
    linkedinUrl: 'https://www.linkedin.com/in/prahaspathi22',
    leetcodeUrl: 'https://leetcode.com/u/711524BAD114',
    codechefUrl: 'https://www.codechef.com/users/prahaspathi',
  },
  projects: {
    'datapilot-ai': {
      githubUrl: '', // Add real GitHub repository URL when published
      liveDemoUrl: '', // Add real Live Demo URL when deployed
    },
    'senti-ai': {
      githubUrl: '', // Add real GitHub repository URL when published
      liveDemoUrl: '', // Add real Live Demo URL when deployed
    },
  },
  certifications: {
    'coursera-ai-essentials': {
      certificateUrl: '', // Add Coursera verification URL when ready
      certificateImage: '', // Optional: '/images/certs/coursera-ai.png'
    },
    'google-cloud-data-analytics': {
      certificateUrl: '', // Add Google Cloud verification URL when ready
      certificateImage: '', // Optional: '/images/certs/gcp-data.png'
    },
    'aws-cloud-computing': {
      certificateUrl: '', // Add AWS verification URL when ready
      certificateImage: '', // Optional: '/images/certs/aws-cloud.png'
    },
  },
  api: {
    // Uses Vite dev proxy (/api -> http://127.0.0.1:5000) or VITE_API_BASE_URL in production
    baseUrl: import.meta.env.VITE_API_BASE_URL || '',
  },
};
