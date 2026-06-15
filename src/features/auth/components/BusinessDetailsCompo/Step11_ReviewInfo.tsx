// steps/Step11_ReviewInfo.tsx
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React from 'react';
import { StepProps } from '../../types/business.types';
import { hp, wp } from '../../../../shared/utils/responsive';
import { Colors } from '../../../../app/constants/colors';
import { FONT_FAMILY } from '../../../../app/constants/typography';
import { globalStyles } from '../../../../shared/ui/styles/globalStyles';
import {
  CheckCircle,
  Briefcase,
  Target,
  MapPin,
  TrendingUp,
  Heart,
  Award,
  Share2,
  Edit2,
  DollarSign,
  Users,
  Store,
} from 'lucide-react-native';
import {
  useAppDispatch,
  useAppSelector,
} from '../../../../app/hooks/useAppDispatch';
import { setCurrentStep } from '../../redux/slices/steps/stepsSlice';

const Step11_ReviewInfo: React.FC<StepProps> = ({ data, onChange }) => {
  const dispatch = useAppDispatch();
  const stepList = useAppSelector((state: any) => state.steps.stepList);
  const userRole = useAppSelector((state: any) => state.role.userRole);

  const getSelectedBusinessTypes = () => {
    if (data.businessTypes && data.businessTypes.length > 0) {
      return data.businessTypes.join(', ');
    }
    return 'Not provided';
  };

  const getSelectedGrowthNeeds = () => {
    if (data.businessGrowthLabels && data.businessGrowthLabels.length > 0) {
      return data.businessGrowthLabels.join(', ');
    }
    if (data.customGrowthNeed) {
      return data.customGrowthNeed;
    }
    return 'Not provided';
  };

  const getSelectedSupportNeeded = () => {
    if (data.supportNeeded && data.supportNeeded.length > 0) {
      return data.supportNeeded.join(', ');
    }
    return 'Not specified';
  };

  const handleEdit = (stepIndex: number) => {
    dispatch(setCurrentStep(stepIndex));
  };

  const findStepIndex = (componentName: string): number => {
    const index = stepList.findIndex(
      (step: any) => step.component === componentName,
    );
    return index !== -1 ? index + 1 : 1;
  };

  const InfoCard = ({
    icon: Icon,
    title,
    children,
    onEdit,
    stepIndex,
  }: any) => (
    <View style={styles.infoCard}>
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleRow}>
          <Icon
            size={wp(5)}
            color={Colors.btnBackground || '#4A90E2'}
            strokeWidth={1.5}
          />
          <Text style={styles.cardTitle}>{title}</Text>
        </View>
        {onEdit && (
          <TouchableOpacity onPress={onEdit} style={styles.editButton}>
            <Edit2
              size={wp(3.5)}
              color={Colors.placeholder || '#999'}
              strokeWidth={1.5}
            />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.cardContent}>{children}</View>
    </View>
  );

  const InfoRow = ({ label, value, isHighlight }: any) => (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, isHighlight && styles.highlightValue]}>
        {value || 'Not provided'}
      </Text>
    </View>
  );

  return (
    <ScrollView
      style={globalStyles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Header Section */}
      <View style={styles.headerSection}>
        <View style={styles.checkmarkCircle}>
          <CheckCircle size={wp(8)} color="#fff" strokeWidth={2} />
        </View>
        <Text style={styles.headerTitle}>Review Your Application</Text>
        <Text style={styles.headerSubtitle}>
          Please verify all information before submitting
        </Text>
      </View>

      {/* Business Info Section */}
      <InfoCard
        icon={Briefcase}
        title="Business Information"
        onEdit={() => handleEdit(findStepIndex('Step1_YourIdea'))}
        stepIndex={1}
      >
        <InfoRow label="Business Type" value={getSelectedBusinessTypes()} />
        <InfoRow label="Business Name" value={data.businessName} />
        <InfoRow label="What do you sell?" value={data.businessDescription} />
        <InfoRow label="Experience" value={data.businessYears} />
      </InfoCard>

      {/* Team Section - Only for certain roles */}
      {(data.teamSize || userRole === 'Small Business Owner') && (
        <InfoCard
          icon={Users}
          title="Team Information"
          onEdit={() => handleEdit(findStepIndex('Step4_WhatAchieve'))}
        >
          <InfoRow label="Team Size" value={data.teamSize} />
        </InfoCard>
      )}

      {/* Customer Acquisition Section */}
      {data.projectStage && (
        <InfoCard
          icon={Store}
          title="Customer Acquisition"
          onEdit={() => handleEdit(findStepIndex('Step5_ShowWork'))}
        >
          <InfoRow label="How Customers Find You" value={data.projectStage} />
        </InfoCard>
      )}

      {/* Business Growth Section */}
      {(getSelectedGrowthNeeds() !== 'Not provided' ||
        data.monthlyEarnings) && (
        <InfoCard
          icon={TrendingUp}
          title="Business Growth"
          onEdit={() => handleEdit(findStepIndex('Step6_OperateFrom'))}
        >
          <InfoRow
            label="What Would Help Growth"
            value={getSelectedGrowthNeeds()}
            isHighlight={true}
          />
          {data.monthlyEarnings && (
            <InfoRow label="Monthly Earnings" value={data.monthlyEarnings} />
          )}
        </InfoCard>
      )}

      {/* Employment Potential Section */}
      {data.employmentPotential && (
        <InfoCard
          icon={Users}
          title="Employment Potential"
          onEdit={() => handleEdit(findStepIndex('Step7_EmploymentPotential'))}
        >
          <InfoRow label="Hiring Plans" value={data.employmentPotential} />
        </InfoCard>
      )}

      {/* Goals & Impact Section */}
      {data.whatAchieve && (
        <InfoCard
          icon={Target}
          title="Goals & Impact"
          onEdit={() => handleEdit(findStepIndex('Step8_AnyExp'))}
        >
          <InfoRow label="What You Want To Achieve" value={data.whatAchieve} />
          {data.supportDetails && (
            <InfoRow label="Community Impact" value={data.supportDetails} />
          )}
        </InfoCard>
      )}

      {/* Location Section */}
      {(data.operateFrom || data.city) && (
        <InfoCard
          icon={MapPin}
          title="Location"
          onEdit={() => handleEdit(findStepIndex('Step9_Support'))}
        >
          <InfoRow
            label="Operating From"
            value={
              data.operateFrom === 'Other'
                ? data.customLocation || 'Not provided'
                : data.operateFrom || 'Not provided'
            }
          />
          {data.city && <InfoRow label="City" value={data.city} />}
        </InfoCard>
      )}

      {/* Support Section */}
      {(getSelectedSupportNeeded() !== 'Not specified' ||
        data.supportDetails) && (
        <InfoCard
          icon={Heart}
          title="Support Needed"
          onEdit={() => handleEdit(findStepIndex('Step9_Support'))}
        >
          <InfoRow
            label="Types of Support"
            value={getSelectedSupportNeeded()}
          />
          {data.supportDetails && (
            <View style={styles.additionalDetails}>
              <Text style={styles.additionalLabel}>Additional Details:</Text>
              <Text style={styles.additionalText}>{data.supportDetails}</Text>
            </View>
          )}
        </InfoCard>
      )}

      {/* Media Section */}
      {data.ImageorVideo && data.ImageorVideo.uri && (
        <InfoCard
          icon={Award}
          title="Business Media"
          onEdit={() => handleEdit(findStepIndex('Step3_HowIdeaHelp'))}
        >
          <View style={styles.mediaPreview}>
            <Text style={styles.mediaName}>
              {data.ImageorVideo.name || 'Media file'}
            </Text>
            <Text style={styles.mediaType}>
              {data.ImageorVideo.mediaType === 'video' ? 'Video' : 'Image'} •
              {data.ImageorVideo.size
                ? (data.ImageorVideo.size / 1024).toFixed(2)
                : '0'}{' '}
              KB
            </Text>
          </View>
        </InfoCard>
      )}

      {/* Portfolio Link */}
      {data?.portfolioLink && (
        <InfoCard
          icon={Share2}
          title="Portfolio / Work Link"
          onEdit={() => handleEdit(findStepIndex('Step5_ShowWork'))}
        >
          <Text style={styles.portfolioLink}>{data.portfolioLink}</Text>
        </InfoCard>
      )}

      {/* Investment Required */}
      {data?.investmentRequired && (
        <InfoCard icon={DollarSign} title="Investment Required">
          <InfoRow label="Investment Amount" value={data.investmentRequired} />
        </InfoCard>
      )}

      <View style={styles.footerSpace} />
    </ScrollView>
  );
};

export default Step11_ReviewInfo;

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: hp(4),
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: hp(3),
    marginTop: hp(2),
  },
  checkmarkCircle: {
    width: wp(14),
    height: wp(14),
    borderRadius: wp(7),
    backgroundColor: Colors.btnBackground || '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(1.5),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontSize: wp(5.5),
    fontFamily: FONT_FAMILY.BOLD,
    color: Colors.title || '#000',
    marginBottom: hp(0.5),
  },
  headerSubtitle: {
    fontSize: wp(3.5),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.placeholder || '#999',
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: Colors.lightgrey || '#f9f9f9',
    borderRadius: wp(4),
    padding: wp(4),
    marginBottom: hp(1.5),
    marginHorizontal: wp(1),
    borderWidth: 1,
    borderColor: Colors.border || '#E5E5E5',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(1.5),
    paddingBottom: hp(1),
    borderBottomWidth: 1,
    borderBottomColor: Colors.border || '#E5E5E5',
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
  },
  cardTitle: {
    fontSize: wp(4),
    fontFamily: FONT_FAMILY.SEMI_BOLD,
    color: Colors.title || '#000',
  },
  editButton: {
    padding: wp(1),
  },
  cardContent: {
    gap: hp(0.8),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: hp(0.5),
  },
  infoLabel: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.placeholder || '#999',
    flex: 1,
  },
  infoValue: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.title || '#000',
    flex: 2,
    textAlign: 'right',
  },
  highlightValue: {
    color: Colors.btnBackground || '#4A90E2',
    fontFamily: FONT_FAMILY.SEMI_BOLD,
  },
  additionalDetails: {
    marginTop: hp(1),
    paddingTop: hp(1),
    borderTopWidth: 1,
    borderTopColor: Colors.border || '#E5E5E5',
  },
  additionalLabel: {
    fontSize: wp(3),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.placeholder || '#999',
    marginBottom: hp(0.5),
  },
  additionalText: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.title || '#000',
    lineHeight: hp(2.2),
  },
  mediaPreview: {
    paddingVertical: hp(0.5),
  },
  mediaName: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.MEDIUM,
    color: Colors.title || '#000',
    marginBottom: hp(0.3),
  },
  mediaType: {
    fontSize: wp(2.8),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.placeholder || '#999',
  },
  portfolioLink: {
    fontSize: wp(3.2),
    fontFamily: FONT_FAMILY.REGULAR,
    color: Colors.btnBackground || '#4A90E2',
    textDecorationLine: 'underline',
  },
  footerSpace: {
    height: hp(2),
  },
});
