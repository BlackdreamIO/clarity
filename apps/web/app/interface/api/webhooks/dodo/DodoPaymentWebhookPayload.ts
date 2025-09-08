export interface DodoPaymentWebhookPayload {
    business_id: string;
    data: {
        billing: {
            city: string;
            country: string;
            state: string;
            street: string;
            zipcode: string;
        };
        brand_id: string;
        business_id: string;
        card_issuing_country: string;
        card_last_four: string;
        card_network: string;
        card_type: string;
        checkout_session_id: string;
        created_at: string;
        currency: string;
        customer: {
            customer_id: string;
            email: string;
            name: string;
        };
        digital_products_delivered: boolean;
        discount_id: string | null;
        disputes: Array<unknown>;
        error_code: string | null;
        error_message: string | null;
        metadata: Record<string, unknown>;
        payload_type: string;
        payment_id: string;
        payment_link: string;
        payment_method: string;
        payment_method_type: string | null;
        product_cart: Array<{
            product_id: string;
            quantity: number;
        }>;
        refunds: Array<unknown>;
        settlement_amount: number;
        settlement_currency: string;
        settlement_tax: number | null;
        status: string;
        subscription_id: string | null;
        tax: number | null;
        total_amount: number;
        updated_at: string | null;
    };
    timestamp: string;
    type: "payment.succeeded" | "payment.failed" | "payment.cancelled";
}
