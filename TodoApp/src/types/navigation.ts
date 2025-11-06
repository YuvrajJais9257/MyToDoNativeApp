export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainStackParamList = {
  TaskList: undefined;
  CreateTask: undefined;
  EditTask: { taskId: string };
};

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};