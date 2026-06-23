// components/BusinessDetailsCompo/DynamicStepRenderer.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { StepProps } from '../../types/business.types';
import Step1_YourIdea from './Step1_YourIdea';
import Step2_DescribeIdea from './Step2_DescribeIdea';
import Step3_HowIdeaHelp from './Step3_HowIdeaHelp';
import Step4_WhatAchieve from './Step4_WhatAchieve';
import Step5_ShowWork from './Step5_ShowWork';
import Step6_OperateFrom from './Step6_OperateFrom';
import Step7_EmploymentPotential from './Step7_EmploymentPotential';
import Step8_AnyExp from './Step8_AnyExp';
import Step9_Support from './Step9_Support';
import Step10_MonthlyEarnings from './Step10_MonthlyEarnings';
import Step11_ReviewInfo from './Step11_ReviewInfo';
import Step13_AnyExp from './Step13_AnyExp';

interface DynamicStepRendererProps extends StepProps {
  componentName: string;
  contentData: [];
  
}

const DynamicStepRenderer: React.FC<DynamicStepRendererProps> = ({
  componentName,
  data,
  onChange,
  contentData,
}) => {
  switch (componentName) {
    case 'Step1_YourIdea':
      return (
        <Step1_YourIdea
          data={data}
          onChange={onChange}
          contentData={contentData}
        />
      );
    case 'Step2_DescribeIdea':
      return (
        <Step2_DescribeIdea
          data={data}
          onChange={onChange}
          contentData={contentData}
        />
      );
    case 'Step3_HowIdeaHelp':
      return (
        <Step3_HowIdeaHelp
          data={data}
          onChange={onChange}
          contentData={contentData}
        />
      );
    case 'Step4_WhatAchieve':
      return (
        <Step4_WhatAchieve
          data={data}
          onChange={onChange}
          contentData={contentData}
        />
      );
    case 'Step5_ShowWork':
      return (
        <Step5_ShowWork
          data={data}
          onChange={onChange}
          contentData={contentData}
        />
      );
    case 'Step6_OperateFrom':
      return (
        <Step6_OperateFrom
          data={data}
          onChange={onChange}
          contentData={contentData}
        />
      );
    case 'Step7_EmploymentPotential':
      return (
        <Step7_EmploymentPotential
          data={data}
          onChange={onChange}
          contentData={contentData}
        />
      );
    case 'Step8_AnyExp':
      return (
        <Step8_AnyExp
          data={data}
          onChange={onChange}
          contentData={contentData}
        />
      );
    case 'Step9_Support':
      return (
        <Step9_Support
          data={data}
          onChange={onChange}
          contentData={contentData}
        />
      );
    case 'Step10_MonthlyEarnings':
      return (
        <Step10_MonthlyEarnings
          data={data}
          onChange={onChange}
          contentData={contentData}
        />
      );
    case 'Step13_AnyExp':
      return (
        <Step13_AnyExp
          data={data}
          onChange={onChange}
          contentData={contentData}
        />
      );
    case 'Step11_ReviewInfo':
      return (
        <Step11_ReviewInfo
          data={data}
          onChange={onChange}
          contentData={contentData}
        />
      );
    default:
      return (
        <View style={{ padding: 20 }}>
          <Text>Step not found: {componentName}</Text>
        </View>
      );
  }
};

export default DynamicStepRenderer;
