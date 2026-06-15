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
        data: [
          { id: 'agriculture', label: 'Agriculture', type: 'New Entrepreneur' },
          { id: 'Retail', label: 'Retail', type: 'New Entrepreneur' },
          { id: 'food', label: 'Food & Catering', type: 'New Entrepreneur' },
          {
            id: 'transportation',
            label: 'Transportation',
            type: 'New Entrepreneur',
          },
          {
            id: 'manufacturing',
            label: 'Manufacturing',
            type: 'New Entrepreneur',
          },
          {
            id: 'technology',
            label: 'Technology',
            type: 'New Entrepreneur',
          },
          { id: 'education', label: 'Education', type: 'New Entrepreneur' },
          { id: 'healthcare', label: 'Healthcare', type: 'New Entrepreneur' },
          {
            id: 'construction',
            label: 'Construction',
            type: 'New Entrepreneur',
          },
          {
            id: 'creative',
            label: 'Creative Services',
            type: 'New Entrepreneur',
          },
          { id: 'social', label: 'Social Impact', type: 'New Entrepreneur' },
          { id: 'Others', label: 'Other', type: 'New Entrepreneur' },
        ],
      },
      {
        id: 'step2',
        component: 'Step2_DescribeIdea',
        title: 'Describe Your Idea',
        subtitle: 'Describe your business idea in your own words.',
        isRequired: true,
        data: [
          { id: 'agriculture', label: 'Agriculture', type: 'New Entrepreneur' },
        ],
      },
      {
        id: 'step13',
        component: 'Step13_AnyExp',
        title: 'Do You Have Any Experience?',
        subtitle:
          'Tell us if you have done anything related to this idea before.',
        isRequired: true,
        data: [
          { id: '0-1', label: 'No Experience Yet', type: 'New Entrepreneur' },
          {
            id: '1-3',
            label: 'I Have Some Skills But Never Ran A Business',
            type: 'New Entrepreneur',
          },
          {
            id: '3-5',
            label: 'I Have Tried Before But Stopped',
            type: 'New Entrepreneur',
          },
          {
            id: '5-10',
            label: 'I Have Worked For Someone In This Field',
            type: 'New Entrepreneur',
          },
          {
            id: '10+',
            label: 'If yes, tell us more: (optional)',
            type: 'New Entrepreneur',
          },
        ],
      },
      {
        id: 'step4',
        component: 'Step4_WhatAchieve',
        title: 'What Support Would Help You Start?',
        subtitle: 'Choose all that apply.',
        isRequired: true,
        data: [
          {
            id: 'funding',
            label: 'Funding & Capital',
            type: 'New Entrepreneur',
          },
          {
            id: 'mentorship',
            label: 'Mentorship & Guidelines',
            type: 'New Entrepreneur',
          },
          {
            id: 'training',
            label: 'Training & Skills',
            type: 'New Entrepreneur',
          },
          {
            id: 'equipment',
            label: 'Equipment & Tools',
            type: 'New Entrepreneur',
          },
          {
            id: 'workspace',
            label: 'A Workspace & Location',
            type: 'New Entrepreneur',
          },
          {
            id: 'business',
            label: 'Business Registeration Help',
            type: 'New Entrepreneur',
          },
          {
            id: 'customers',
            label: 'Finding Customers?',
            type: 'New Entrepreneur',
          },
          {
            id: 'suppliers',
            label: 'Finding Suppliers',
            type: 'New Entrepreneur',
          },
        ],
      },
      {
        id: 'step5',
        component: 'Step5_ShowWork',
        title: 'Employment Potential',
        subtitle: 'If You Start, How Many People Could Work With You.',
        isRequired: true,
        data: [
          { id: 'me', label: 'Just Me', type: 'New Entrepreneur' },
          { id: 'people', label: '1 - 3 People', type: 'New Entrepreneur' },
          { id: '10people', label: '4 - 10 People', type: 'New Entrepreneur' },
          {
            id: 'more',
            label: 'More Than 10 People',
            type: 'New Entrepreneur',
          },
          {
            id: 'Social',
            label: 'Tell Us Who They Could Be: (Optional)',
            type: 'New Entrepreneur',
          },
        ],
      },
      {
        id: 'step6',
        component: 'Step6_OperateFrom',
        title: 'What Do You Want To Achieve?',
        subtitle: 'Choose what matters most to you.',
        isRequired: true,
        data: [
          {
            id: 'Business',
            label: 'Start My Business',
            type: 'New Entrepreneur',
          },
          {
            id: 'Income',
            label: 'Earn A Stable Income',
            type: 'New Entrepreneur',
          },
          {
            id: 'Community',
            label: 'Create Jobs In My Community',
            type: 'New Entrepreneur',
          },
          {
            id: 'Skills',
            label: 'Learn New Skills',
            type: 'New Entrepreneur',
          },
          {
            id: 'Proud',
            label: 'Build Something I m Proud Of',
            type: 'New Entrepreneur',
          },
          {
            id: 'Family',
            label: 'Support My Family',
            type: 'New Entrepreneur',
          },
        ],
      },
      {
        id: 'step9',
        component: 'Step9_Support',
        title: 'How Could Your Idea Help Others?',
        subtitle: 'Tell us how your business could support your community.',
        isRequired: true,
        data: [
          { id: 'agriculture', label: 'Idea', type: 'New Entrepreneur' },
        ],
      },
      {
        id: 'step3',
        component: 'Step3_HowIdeaHelp',
        title: 'Show What You Do?',
        subtitle:
          'Upload photos of your work, products, services, or activities.',
        isRequired: true,
        data: [
          { id: 'agriculture', label: 'Agriculture', type: 'New Entrepreneur' },
        ],
      },
      {
        id: 'step9',
        component: 'Step9_Support',
        title: 'Where Do You Operate From?',
        subtitle:
          'Tell us the main area where you provide your services or activities.',
        isRequired: false,
        data: [
          { id: 'agriculture', label: 'Agriculture', type: 'No New Entrepreneur' },
        ],
      },
      {
        id: 'step11',
        component: 'Step11_ReviewInfo',
        title: 'Review',
        subtitle: 'Verify your information',
        isRequired: true,
        data: [
          { id: 'agriculture', label: 'Agriculture', type: 'New Entrepreneur' },
        ],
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
        data: [
          { id: 'agriculture', label: 'Agriculture / Farming' },
          { id: 'food', label: 'Food & Catering' },
          { id: 'Retail', label: 'Retail / Shop' },
          { id: 'transportation', label: 'Transportation' },
          { id: 'manufacturing', label: 'Manufacturing / Production' },
          { id: 'technology', label: 'Technology' },
          {
            id: 'Construction',
            label: 'Construction / Building',
          },
          { id: 'Beauty', label: 'Beauty & Hair' },
          { id: 'Clothing', label: 'Clothing & Sewing' },
          { id: 'creative', label: 'Creative Services' },
          { id: 'Cleaning', label: 'Cleaning Services' },
          { id: 'Repairs', label: 'Repairs & Maintenance' },
          { id: 'Education', label: 'Education / Training' },
          { id: 'Healthcare', label: 'Healthcare' },
          { id: 'Others', label: 'Other' },
        ],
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
        data: [
          { id: 'alone', label: 'I Work Alone' },
          { id: 'family', label: 'Family Members Help Me' },
          { id: '1-5', label: 'I Have A Small Team (1-5 People)' },
          { id: '5+', label: 'I Have Many Workers (5+ People)' },
          { id: 'how', label: 'How Many People Work With You Now?' },
        ],
      },
      {
        id: 'step5',
        component: 'Step5_ShowWork',
        title: 'How Do Customers Find You?',
        subtitle: 'Tell us how people buy from you',
        isRequired: true,
        data: [
          { id: 'Location', label: 'They Come To My Location' },
          { id: 'Deliver', label: 'I Deliver To Them' },
          { id: 'WhatsApp', label: 'Through WhatsApp' },
          { id: 'Mouth', label: 'Word Of Mouth' },
          { id: 'Social', label: 'Social Media' },
          { id: 'Online', label: 'Online / Website' },
        ],
      },
      {
        id: 'step6',
        component: 'Step6_OperateFrom',
        title: 'What Would Help Your\nBusiness Grow?',
        subtitle: 'Choose all that apply.',
        isRequired: true,
        data: [
          { id: 'Customers', label: 'More Customers' },
          { id: 'Funding', label: 'Funding / Investment' },
          { id: 'Mentorship', label: 'Mentorship & Business Advice' },
          { id: 'Suppliers', label: 'Better Suppliers / Better Price' },
          { id: 'Equipment', label: 'Equipment & Tools' },
          { id: 'Transport', label: 'Transport / Delivery' },
          { id: 'Marketing', label: 'Marketing & Advertising' },
          { id: 'Technology', label: 'Technology / Internet' },
          { id: 'Workspace', label: 'Bigger Workspace' },
        ],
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
        title: 'What Is Your Area Of Expertise',
        subtitle: 'Select the industries you know best. Choose all that apply',
        isRequired: true,
        data: [
          {
            id: 'agriculture',
            label: 'Agriculture / Farming',
            type: 'Mentor & Advisor',
          },
          { id: 'food', label: 'Food & Catering', type: 'Mentor & Advisor' },
          { id: 'Retail', label: 'Retail / Shop', type: 'Mentor & Advisor' },

          {
            id: 'manufacturing',
            label: 'Manufacturing',
            type: 'Mentor & Advisor',
          },
          {
            id: 'technology',
            label: 'Technology',
            type: 'Mentor & Advisor',
          },
          {
            id: 'finance',
            label: 'Finance & Accounting',
            type: 'Mentor & Advisor',
          },

          {
            id: 'marketing',
            label: 'Marketing & Sales',
            type: 'Mentor & Advisor',
          },
          {
            id: 'construction',
            label: 'Construction',
            type: 'Mentor & Advisor',
          },
          {
            id: 'business',
            label: 'General business management',
            type: 'Mentor & Advisor',
          },
          {
            id: 'legal',
            label: 'Legal & Compliance',
            type: 'Mentor & Advisor',
          },
          { id: 'Human', label: 'Human Resources', type: 'Mentor & Advisor' },
          { id: 'Others', label: 'Other', type: 'Mentor & Advisor' },
        ],
      },
      {
        id: 'Step2',
        component: 'Step13_AnyExp',
        title: 'Tell Us About Your Experience',
        subtitle: 'How many years of experience do you have?',
        isRequired: true,
        data: [
          { id: '5-10', label: '5 - 10 Years', type: 'Mentor & Advisor' },
          { id: '10-20', label: '10 - 20 Years', type: 'Mentor & Advisor' },
          { id: '20-30', label: '20 - 30 Years', type: 'Mentor & Advisor' },
          {
            id: 'More Than 10',
            label: 'More Than 30 Years',
            type: 'Mentor & Advisor',
          },
        ],
      },
      {
        id: 'step3',
        component: 'Step4_WhatAchieve',
        title: 'How Do You Want To Help?',
        subtitle: 'Choose the way you can support entrepreneurs.',
        isRequired: true,
        data: [
          {
            id: 'Mentoring',
            label: 'One-On-One Mentoring Sessions',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Workshops',
            label: 'Group Workshops Or Talks',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Business',
            label: 'Business Plan Review',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Financial',
            label: 'Financial Advice And Record Keeping',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Customers',
            label: 'Help Finding Customers',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Suppliers',
            label: 'Help Finding Suppliers',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Networking',
            label: 'Industry Introductions & Networking',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Training',
            label: 'Skills Training',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Chat',
            label: 'Online Advice Via Chat',
            type: 'Mentor & Advisor',
          },
        ],
      },
      {
        id: 'step4',
        component: 'Step5_ShowWork',
        title: 'When Are You Available?',
        subtitle: 'Tell entrepreneurs when they can reach you.',
        isRequired: true,
        data: [
          {
            id: 'Mornings',
            label: 'Weekday Mornings',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Afternoons',
            label: 'Weekday Afternoons',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Evenings',
            label: 'Weekday Evenings',
            type: 'Mentor & Advisor',
          },
          { id: 'Weekends', label: 'Weekends', type: 'Mentor & Advisor' },
          {
            id: 'Flexible',
            label: 'Flexible -- Contact Me Anytime',
            type: 'Mentor & Advisor',
          },
        ],
      },
      {
        id: 'step5',
        component: 'Step6_OperateFrom',
        title: 'How Many People Can You Mentor At A Time?',
        subtitle: '',
        isRequired: true,
        data: [
          {
            id: '1-2',
            label: '1 - 2 People',
            type: 'Mentor & Advisor',
          },
          {
            id: '3-5',
            label: '3 - 5 People',
            type: 'Mentor & Advisor',
          },
          {
            id: '5-10',
            label: '5 - 10 People',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Group',
            label: 'More Than 10 (Group Sessions)',
            type: 'Mentor & Advisor',
          },
        ],
      },
      {
        id: 'step6',
        component: 'Step5_ShowWork',
        title: 'Do You Charge For Your Time?',
        subtitle: 'Tell entrepreneurs when they can reach you.',
        isRequired: false,
        data: [
          {
            id: 'free',
            label: 'Free -- I Want To Give Back',
            type: 'Mentor & Advisor',
          },
          {
            id: 'First',
            label: 'Free For The First Session, Then We Discuss',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Charge',
            label: 'Yes, I Charge A Fee',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Situation',
            label: 'Depends On The Situation',
            type: 'Mentor & Advisor',
          },
        ],
      },
      {
        id: 'step8',
        component: 'Step4_WhatAchieve',
        title: 'What Type Of Entrepreneur Do You Want To Mentor?',
        subtitle: 'Verify your information',
        isRequired: true,
        data: [
          {
            id: 'Ideas',
            label: 'People With New Ideas (Not Started Yet)',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Grow',
            label: 'Small Business Wanting To Grow',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Industry',
            label: 'Business In My Industry',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Women',
            label: 'Women Entrepreneurs',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Young',
            label: 'Young Entrepreneurs Under 30',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Rural',
            label: 'Rural Businesses',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Guidance',
            label: 'Anyone Who Needs Guidance',
            type: 'Mentor & Advisor',
          },
        ],
      },
      {
        id: 'step9',
        component: 'Step6_OperateFrom',
        title: 'What Impact Do You Want To Make?',
        subtitle: 'Choose what matters most to you.',
        isRequired: true,
        data: [
          {
            id: 'Business',
            label: 'Help Someone Start A Business',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Jobs',
            label: 'Help Business Create Jobs',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Learned',
            label: 'Share The Skills I Have Learned',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Stronger',
            label: 'Build Stronger Communities',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Where',
            label: 'Give Back To Where I Came From',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Generation',
            label: 'Help The Next Generation Succeed',
            type: 'Mentor & Advisor',
          },
        ],
      },
      {
        id: 'step10',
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
        component: 'Step4_WhatAchieve',
        title: 'What Type Of Investor Are You?',
        subtitle: 'Help us understand how you invest.',
        isRequired: true,
        data: [
          {
            id: 'Ideas',
            label: 'Individual / Angel Investor',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Grow',
            label: 'Investment Company Or Fraud',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Industry',
            label: 'Community Development Organisation',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Women',
            label: 'Government Or Public Sector',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Young',
            label: 'Corporate (Investing On Behalf Of A Company)',
            type: 'Mentor & Advisor',
          },
        ],
      },
      {
        id: 'step2',
        component: 'Step1_YourIdea',
        title: 'What Industries Invest You?',
        subtitle:
          'Select the sectors you want to invest in. Choose all that apply',
        isRequired: true,
        data: [
          { id: 'agriculture', label: 'Agriculture / Farming' },
          { id: 'food', label: 'Food & Catering' },
          { id: 'Retail', label: 'Retail / Shop' },
          { id: 'manufacturing', label: 'Manufacturing / Production' },
          { id: 'technology', label: 'Technology' },
          { id: 'transportation', label: 'Transportation' },

          {
            id: 'Construction',
            label: 'Construction / Building',
          },
          { id: 'Beauty', label: 'Beauty & Personal Care' },
          { id: 'Clothing', label: 'Clothing & Fashion' },
          { id: 'Education', label: 'Education' },
          { id: 'Healthcare', label: 'Healthcare' },
          { id: 'creative', label: 'Creative Services' },

          { id: 'Others', label: 'Any Sector With Potential' },
        ],
      },
      {
        id: 'step3',
        component: 'Step6_OperateFrom',
        title: 'What Is Your Typical Investment Range?',
        subtitle: 'How much do you usually invest in one business?',
        isRequired: true,
        data: [
          { id: 'Less Than R 10,000', label: 'Less Than R 10,000' },
          { id: 'R 10,000 - R 50,000', label: 'R 10,000 - R 50,000' },
          { id: 'R 50,000 - 200,000', label: 'R 50,000 - 200,000' },
          { id: 'R 2000,000 - 1,000,000', label: 'R 2000,000 - 1,000,000' },
          { id: 'Opportunity', label: 'Depends On The Opportunity' },
        ],
      },
      {
        id: 'step4',
        component: 'Step4_WhatAchieve',
        title: 'What Do You Look For In A Business?',
        subtitle: 'Choose what matters most to you when deciding to invest.',
        isRequired: true,
        data: [
          { id: 'Personal', label: 'A Strong Personal Story' },
          { id: 'Plan', label: 'Clear Business Plan' },
          { id: 'Revenue', label: 'Existing Customers And Revenue' },
          { id: 'Potential', label: 'Job Creation Potential' },
          { id: 'Community', label: 'Community Impact' },
          { id: 'Potential', label: 'Scalability / Growth Potential' },
          { id: 'Behind', label: 'The Person Behind The Business' },
          { id: 'Location', label: 'Location (Near Me)' },
        ],
      },
      {
        id: 'step5',
        component: 'Step6_OperateFrom',
        title: 'Besides Funding, What Else Can You Offer?',
        subtitle: 'Many business need more than just money.',
        isRequired: true,
        data: [
          { id: 'Personal', label: 'Business Mentoring & Advice' },
          { id: 'Plan', label: 'Industry Connections & Networking' },
          { id: 'Revenue', label: 'Access To Suppliers' },
          { id: 'Potential', label: 'Training And Skills Development' },
          { id: 'Community', label: 'Marketing And Branding Support' },
          { id: 'Potential', label: 'Workspace Or Equipment' },
          { id: 'Behind', label: 'Just Funding -- Nothing Else' },
          { id: 'Location', label: 'Location (Near Me)' },
        ],
      },
      {
        id: 'step6',
        component: 'Step4_WhatAchieve',
        title: 'Business Stage Preference',
        subtitle: 'What Stage Of Business DO You Prefer To Invest In?',
        isRequired: true,
        data: [
          { id: 'Personal', label: 'Brand New Ideas (Not Started)' },
          { id: 'Plan', label: 'Just Started (Less Than One Year)' },
          { id: 'Revenue', label: 'Runnning Businesses(1 - 5 Years)' },
          { id: 'Potential', label: 'Established Businesses (5+ Years)' },
          { id: 'Community', label: 'Any Stage' },
        ],
      },
      {
        id: 'step7',
        component: 'Step6_OperateFrom',
        title: 'Your Impact Goals',
        subtitle: 'What Impact Do You Want Your Investments To Make?',
        isRequired: true,
        data: [
          { id: 'Personal', label: 'Create Jobs In Communities' },
          { id: 'Plan', label: 'Reduce Poverty' },
          { id: 'Revenue', label: 'Grow The Local Economy' },
          { id: 'Potential', label: 'Support Women Entrepreneurs' },
          { id: 'Community', label: 'Support Youth Employment' },
          { id: 'Community', label: 'Built Sustainable Businesses' },
          { id: 'Community', label: 'Develop Rural Areas' },
        ],
      },

      {
        id: 'step8',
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
        title: 'What Do You Source',
        subtitle:
          'What Products or Services Can You Help Businesses Find? Select all that apply',
        isRequired: true,
        data: [
          { id: 'Groceries', label: 'Food & Groceries' },
          { id: 'Materials', label: 'Raw Materials' },
          { id: 'Farming', label: 'Farming Supplies (feed, seed, fertiliser)' },
          { id: 'Materials', label: 'Building Materials' },
          { id: 'Clothing', label: 'Fabric & Clothing Materials' },
          { id: 'Equipment', label: 'Equipment And Machinery' },

          {
            id: 'Packaging',
            label: 'Packaging',
          },
          { id: 'Electronics', label: 'Technology & Electronics' },
          { id: 'Logistics', label: 'Transport And Logistics' },

          { id: 'Others', label: 'Other' },
        ],
      },
      {
        id: 'Step2',
        component: 'Step13_AnyExp',
        title: 'Tell Us About Your Network',
        subtitle: 'How many suppliers do you work with?',
        isRequired: true,
        data: [
          { id: '5-10', label: '5 - 10 Suppliers', type: 'Mentor & Advisor' },
          { id: '10-20', label: '5 - 15 Suppliers', type: 'Mentor & Advisor' },
          { id: '20-30', label: '15 - 50 Suppliers', type: 'Mentor & Advisor' },
          {
            id: 'More Than 50',
            label: 'More Than 50 Suppliers',
            type: 'Mentor & Advisor',
          },
        ],
      },
      {
        id: 'step3',
        component: 'Step6_OperateFrom',
        title: 'Areas You Cover',
        subtitle:
          'Where can you help businesses? Select the areas you can serve.',
        isRequired: true,
        data: [
          { id: 'Gauteng', label: 'Gauteng', type: 'Mentor & Advisor' },
          { id: 'KwaZulu', label: 'KwaZulu-Natal', type: 'Mentor & Advisor' },
          { id: 'Western', label: 'Western Cape', type: 'Mentor & Advisor' },
          {
            id: 'Estern',
            label: 'Estern Cape',
            type: 'Mentor & Advisor',
          },
          { id: 'Limpopo', label: 'Limpopo', type: 'Mentor & Advisor' },
          { id: 'Mpumalanga', label: 'Mpumalanga', type: 'Mentor & Advisor' },
          { id: 'State', label: 'Free State', type: 'Mentor & Advisor' },
          { id: 'North', label: 'North West', type: 'Mentor & Advisor' },
          { id: 'Northern', label: 'Northern Cape', type: 'Mentor & Advisor' },
          { id: 'Nationwide', label: 'Nationwide', type: 'Mentor & Advisor' },
        ],
      },
      {
        id: 'step4',
        component: 'Step4_WhatAchieve',
        title: 'Your Fee Structure',
        subtitle: 'How do you charge for your services?',
        isRequired: false,
        data: [
          {
            id: 'Community',
            label: 'Free -- I Help My Community',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Commission',
            label: 'Small Commission On Each Order',
            type: 'Mentor & Advisor',
          },
          { id: 'Monthly', label: 'Monthly Fee', type: 'Mentor & Advisor' },
          {
            id: 'Depends',
            label: 'Depends On The Deal',
            type: 'Mentor & Advisor',
          },
          { id: 'Discuss', label: 'We Can Discuss', type: 'Mentor & Advisor' },
        ],
      },
      {
        id: 'step5',
        component: 'Step6_OperateFrom',
        title: 'Who Do You Help Best',
        subtitle: 'What Type Of Business Can You Help Most.',
        isRequired: true,
        data: [
          {
            id: 'Shops',
            label: 'Spaza Shops & Small Retailers',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Food',
            label: 'Food Sailers And Caterers',
            type: 'Mentor & Advisor',
          },
          { id: 'Farmers', label: 'Farmers', type: 'Mentor & Advisor' },
          {
            id: 'Manufacturers',
            label: 'Manufacturers',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Construction',
            label: 'Construction Businesses',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Salons',
            label: 'Hair Salons And Beauty',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Clothing',
            label: 'Clothing Businesses',
            type: 'Mentor & Advisor',
          },
          {
            id: 'Business',
            label: 'Any Small Business',
            type: 'Mentor & Advisor',
          },
        ],
      },
      {
        id: 'step6',
        component: 'Step4_WhatAchieve',
        title: 'Business Stage Preference',
        subtitle: 'What Stage Of Business DO You Prefer To Invest In?',
        isRequired: true,
        data: [
          { id: 'Personal', label: 'Brand New Ideas (Not Started)' },
          { id: 'Plan', label: 'Just Started (Less Than One Year)' },
          { id: 'Revenue', label: 'Runnning Businesses(1 - 5 Years)' },
          { id: 'Potential', label: 'Established Businesses (5+ Years)' },
          { id: 'Community', label: 'Any Stage' },
        ],
      },
      {
        id: 'Step7',
        component: 'Step13_AnyExp',
        title: 'Tell Us About Your Experience',
        subtitle: 'How many years of experience do you have?',
        isRequired: true,
        data: [
          { id: '5-10', label: '5 - 10 Years', type: 'Sourcing Partner' },
          { id: '10-20', label: '10 - 20 Years', type: 'Sourcing Partner' },
          { id: '20-30', label: '20 - 30 Years', type: 'Sourcing Partner' },
          {
            id: 'More Than 10',
            label: 'More Than 30 Years',
            type: 'Sourcing Partner',
          },
        ],
      },
      {
        id: 'step8',
        component: 'Step11_ReviewInfo',
        title: 'Review',
        subtitle: 'Verify your information',
        isRequired: true,
      },
    ],
  },
};

export type RoleType = keyof typeof ROLE_STEPS_CONFIG;
