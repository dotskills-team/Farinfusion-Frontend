import { baseApi } from "../baseApi";
import type { IResponse } from "@/types";

export interface IShopAssistantTurn {
  role: "user" | "model";
  text: string;
}

export interface IShopAssistantRequest {
  message: string;
  history?: IShopAssistantTurn[];
}

export interface IShopAssistantProduct {
  _id: string;
  slug: string;
  title: string;
  brand?: string;
  size?: string;
  price: number;
  discountPrice?: number;
  images: string[];
  availableStock: number;
}

export interface IShopAssistantReply {
  reply: string;
  products: IShopAssistantProduct[];
  /** Short answers or follow-up questions the customer can tap to send. */
  quickReplies?: string[];
}

export const shopAssistantApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    sendShopAssistantMessage: builder.mutation<
      IResponse<IShopAssistantReply>,
      IShopAssistantRequest
    >({
      query: (payload) => ({
        url: "/shop-assistant/chat",
        method: "POST",
        data: payload,
      }),
    }),
  }),
});

export const { useSendShopAssistantMessageMutation } = shopAssistantApi;
