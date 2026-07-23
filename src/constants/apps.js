export const APP_STATUS = {
  ACTIVE: "active",
  COMING_SOON: "coming_soon",
};

export const APPS = [
  {
    id: "finance",
    name: "Tài chính",
    description: "Quản lý thu chi, ngân sách gia đình",
    icon: "account_balance_wallet",
    path: "/finance",
    status: APP_STATUS.ACTIVE,
    color: "#e3f2fd",
  },
  {
    id: "health",
    name: "Sức khoẻ",
    description: "Theo dõi sức khoẻ, lịch tập luyện",
    icon: "directions_run",
    path: "/health",
    status: APP_STATUS.ACTIVE,
    color: "#e8f5e9",
  },
  {
    id: "tasks",
    name: "Công việc",
    description: "Quản lý task, dự án cá nhân",
    icon: "task_alt",
    path: "/tasks",
    status: APP_STATUS.ACTIVE,
    color: "#f3e5f5",
  },
  {
    id: "family",
    name: "Gia đình",
    description: "Lịch gia đình, nhắc nhở chung",
    icon: "family_restroom",
    path: "/family",
    status: APP_STATUS.COMING_SOON,
    color: "#fff3e0",
  },
];