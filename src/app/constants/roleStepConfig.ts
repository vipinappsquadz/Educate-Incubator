// constants/roleStepConfig.ts
export interface Step {
  id: string;
  component: string;
  title: string;
  subtitle: string;
  isRequired: boolean;
}

export const ROLE_STEPS_CONFIG = {
  'New Entrepreneur': {
    steps: [
      {
        id: 'step1',
        component: 'Step1_YourIdea',
        title: 'Tell Us About Your Idea',
        subtitle: 'What kind of business do you want to start',
        isRequired: true,
      },
      {
        id: 'step2',
        component: 'Step2_DescribeIdea',
        title: 'Describe Your Idea',
        subtitle: 'Share details about what you do',
        isRequired: true,
      },
      {
        id: 'step3',
        component: 'Step3_HowIdeaHelp',
        title: 'Show Your Work',
        subtitle: 'Upload photos of your business',
        isRequired: true,
      },
      {
        id: 'step4',
        component: 'Step4_WhatAchieve',
        title: 'Who Works With You?',
        subtitle: 'Tell us about your team',
        isRequired: true,
      },
      {
        id: 'step5',
        component: 'Step5_ShowWork',
        title: 'How Customers Find You',
        subtitle: 'Tell us how people buy from you',
        isRequired: true,
      },
      {
        id: 'step6',
        component: 'Step6_OperateFrom',
        title: 'Business Growth',
        subtitle: 'What would help your business grow?',
        isRequired: true,
      },
      {
        id: 'step7',
        component: 'Step7_EmploymentPotential',
        title: 'Employment Potential',
        subtitle: 'How many people could you hire?',
        isRequired: true,
      },
      {
        id: 'step8',
        component: 'Step8_AnyExp',
        title: 'Your Goals',
        subtitle: 'What do you want to achieve?',
        isRequired: true,
      },
      {
        id: 'step9',
        component: 'Step9_Support',
        title: 'Community Impact',
        subtitle: 'How does your business help others?',
        isRequired: false,
      },
      {
        id: 'step10',
        component: 'Step10_MonthlyEarnings',
        title: 'Monthly Earnings',
        subtitle: 'How much does your business earn?',
        isRequired: true,
      },
      {
        id: 'step11',
        component: 'Step11_ReviewInfo',
        title: 'Review',
        subtitle: 'Verify your information',
        isRequired: true,
      },
    ],
  },
  'Small Business Owner': {
    steps: [
      {
        id: 'step1',
        component: 'Step1_YourIdea',
        title: 'What Type Of Business\nDo You Run?',
        subtitle: 'Select the category that fits best.',
        isRequired: true,
      },
      {
        id: 'step2',
        component: 'Step2_DescribeIdea',
        title: 'Tell Us About Your Business',
        subtitle: 'Share details about what you do and sell.',
        isRequired: true,
      },
      {
        id: 'step3',
        component: 'Step3_HowIdeaHelp',
        title: 'Show What You Do',
        subtitle: 'Upload photos of your business, products, or workspace.',
        isRequired: true,
      },
      {
        id: 'step4',
        component: 'Step4_WhatAchieve',
        title: 'Who Works With You?',
        subtitle: 'Tell us about the people in your business.',
        isRequired: true,
      },
      {
        id: 'step5',
        component: 'Step5_ShowWork',
        title: 'How Do Customers Find You?',
        subtitle: 'Tell us how people buy from you',
        isRequired: true,
      },
      {
        id: 'step6',
        component: 'Step6_OperateFrom',
        title: 'What Would Help Your\nBusiness Grow?',
        subtitle: 'Choose all that apply.',
        isRequired: true,
      },
      {
        id: 'step7',
        component: 'Step7_EmploymentPotential',
        title: 'Employment Potential',
        subtitle:
          'If Your Business Grows, How Many More People Could You Hire.',
        isRequired: true,
      },
      {
        id: 'step8',
        component: 'Step8_AnyExp',
        title: 'What Do You Want To Achieve?',
        subtitle: 'Choose what matters most to you.',
        isRequired: true,
      },
      {
        id: 'step9',
        component: 'Step9_Support',
        title: 'How Does Your Business Help Others?',
        subtitle: 'Tell us how your work supports your community.',
        isRequired: false,
      },
      {
        id: 'step10',
        component: 'Step10_MonthlyEarnings',
        title: 'How Much Does Your Business Earn Per Month?',
        subtitle: 'Tell us how your work supports your community.',
        isRequired: true,
      },
      {
        id: 'step11',
        component: 'Step11_ReviewInfo',
        title: 'Review Your Information',
        subtitle: 'Check your details before submitting your profile',
        isRequired: true,
      },
    ],
  },
  'Mentor & Advisor': {
    steps: [
      {
        id: 'step1',
        component: 'Step1_YourIdea',
        title: 'Your Expertise',
        subtitle: 'Tell us about your experience',
        isRequired: true,
      },
      {
        id: 'step2',
        component: 'Step2_DescribeIdea',
        title: 'Mentorship Areas',
        subtitle: 'Where can you help?',
        isRequired: true,
      },
      {
        id: 'step3',
        component: 'Step4_WhatAchieve',
        title: 'Your Goals',
        subtitle: 'What do you want to achieve as a mentor?',
        isRequired: true,
      },
      {
        id: 'step4',
        component: 'Step5_ShowWork',
        title: 'Your Experience',
        subtitle: 'Share your success stories',
        isRequired: true,
      },
      {
        id: 'step5',
        component: 'Step6_OperateFrom',
        title: 'Support Needed',
        subtitle: 'What would help you mentor better?',
        isRequired: true,
      },
      {
        id: 'step6',
        component: 'Step9_Support',
        title: 'Community Impact',
        subtitle: 'How do you help the community?',
        isRequired: false,
      },
      {
        id: 'step7',
        component: 'Step11_ReviewInfo',
        title: 'Review',
        subtitle: 'Verify your information',
        isRequired: true,
      },
    ],
  },
  Investor: {
    steps: [
      {
        id: 'step1',
        component: 'Step1_YourIdea',
        title: 'Investment Focus',
        subtitle: 'What type of businesses do you invest in?',
        isRequired: true,
      },
      {
        id: 'step2',
        component: 'Step2_DescribeIdea',
        title: 'Investment Areas',
        subtitle: 'Share your investment interests',
        isRequired: true,
      },
      {
        id: 'step3',
        component: 'Step6_OperateFrom',
        title: 'Investment Strategy',
        subtitle: 'How do you evaluate businesses?',
        isRequired: true,
      },
      {
        id: 'step4',
        component: 'Step10_MonthlyEarnings',
        title: 'Investment Range',
        subtitle: 'What is your typical investment amount?',
        isRequired: true,
      },
      {
        id: 'step5',
        component: 'Step11_ReviewInfo',
        title: 'Review',
        subtitle: 'Verify your information',
        isRequired: true,
      },
    ],
  },
  'Sourcing Partner': {
    steps: [
      {
        id: 'step1',
        component: 'Step1_YourIdea',
        title: 'Your Services',
        subtitle: 'What type of sourcing do you provide?',
        isRequired: true,
      },
      {
        id: 'step2',
        component: 'Step2_DescribeIdea',
        title: 'Service Details',
        subtitle: 'Tell us about your sourcing capabilities',
        isRequired: true,
      },
      {
        id: 'step3',
        component: 'Step6_OperateFrom',
        title: 'Business Growth',
        subtitle: 'What would help you grow?',
        isRequired: true,
      },
      {
        id: 'step4',
        component: 'Step9_Support',
        title: 'Community Impact',
        subtitle: 'How do you support businesses?',
        isRequired: false,
      },
      {
        id: 'step5',
        component: 'Step11_ReviewInfo',
        title: 'Review',
        subtitle: 'Verify your information',
        isRequired: true,
      },
    ],
  },
};

export type RoleType = keyof typeof ROLE_STEPS_CONFIG;
