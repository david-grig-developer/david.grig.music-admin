import axiosInstance from "../config/axiosInstance";
import type {
  ISubscription,
  SubscriptionsQuerySortBy,
} from "../types/subscription.types";
import type {
  BaseQueryFnParams,
  QueryFnResponse,
} from "../hooks/shared/useBaseDataGrid";
const getSubscriptions = async (
  query: BaseQueryFnParams<SubscriptionsQuerySortBy>,
) => {
  const { data } = await axiosInstance.get<QueryFnResponse<ISubscription>>(
    "/subscriptions",
    {
      params: query,
    },
  );
  return data;
};

const removeSubscription = async (id: string) => {
  const { data } = await axiosInstance.delete<{
    message: string;
  }>(`/subscriptions/${id}`);
  return data;
};
export {
  getSubscriptions,
  removeSubscription,
};
