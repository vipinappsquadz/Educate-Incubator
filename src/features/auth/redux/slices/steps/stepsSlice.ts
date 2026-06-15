// // redux/slices/steps/stepsSlice.ts
// import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// import { Step } from '../../../../../app/constants/roleStepConfig';

// interface StepsState {
//   currentStep: number;
//   stepList: Step[];
//   completedSteps: number[];
//   totalSteps: number;
// }

// const initialState: StepsState = {
//   currentStep: 1,
//   stepList: [],
//   completedSteps: [],
//   totalSteps: 0,
// };

// const stepsSlice = createSlice({
//   name: 'steps',
//   initialState,
//   reducers: {
//     setSteps: (state, action: PayloadAction<Step[]>) => {
//       state.stepList = action.payload;
//       state.totalSteps = action.payload.length;
//       state.currentStep = 1;
//       state.completedSteps = [];
//     },
//     setCurrentStep: (state, action: PayloadAction<number>) => {
//       state.currentStep = action.payload;
//     },
//     markStepCompleted: (state, action: PayloadAction<number>) => {
//       if (!state.completedSteps.includes(action.payload)) {
//         state.completedSteps.push(action.payload);
//       }
//     },
//     nextStep: (state) => {
//       if (state.currentStep < state.totalSteps) {
//         state.currentStep += 1;
//       }
//     },
//     previousStep: (state) => {
//       if (state.currentStep > 1) {
//         state.currentStep -= 1;
//       }
//     },
//     resetSteps: (state) => {
//       state.currentStep = 1;
//       state.completedSteps = [];
//     },
//   },
// });

// export const { 
//   setSteps,
//   setCurrentStep, 
//   markStepCompleted, 
//   nextStep, 
//   previousStep, 
//   resetSteps 
// } = stepsSlice.actions;

// export default stepsSlice.reducer;





// redux/slices/steps/stepsSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ROLE_STEPS_CONFIG } from '../../../../../app/constants/roleStepConfig';

interface StepsState {
  currentStep: number;
  stepList: any[];
  completedSteps: number[];
  totalSteps: number;
}

const initialState: StepsState = {
  currentStep: 1,
  stepList: [],
  completedSteps: [],
  totalSteps: 0,
};

const stepsSlice = createSlice({
  name: 'steps',
  initialState,
  reducers: {
    initializeStepsByRole: (state, action: PayloadAction<string>) => {
      const role = action.payload;
      const config = ROLE_STEPS_CONFIG[role as keyof typeof ROLE_STEPS_CONFIG];
      if (config) {
        state.stepList = config.steps;
        state.totalSteps = config.steps.length;
        state.currentStep = 1;
        state.completedSteps = [];
      }
    },
    setSteps: (state, action: PayloadAction<any[]>) => {
      state.stepList = action.payload;
      state.totalSteps = action.payload.length;
      state.currentStep = 1;
      state.completedSteps = [];
    },
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    markStepCompleted: (state, action: PayloadAction<number>) => {
      if (!state.completedSteps.includes(action.payload)) {
        state.completedSteps.push(action.payload);
      }
    },
    nextStep: (state) => {
      if (state.currentStep < state.totalSteps) {
        state.currentStep += 1;
      }
    },
    previousStep: (state) => {
      if (state.currentStep > 1) {
        state.currentStep -= 1;
      }
    },
    resetSteps: (state) => {
      state.currentStep = 1;
      state.completedSteps = [];
    },
  },
});

export const { 
  initializeStepsByRole,
  setSteps,
  setCurrentStep, 
  markStepCompleted, 
  nextStep, 
  previousStep, 
  resetSteps 
} = stepsSlice.actions;

export default stepsSlice.reducer;