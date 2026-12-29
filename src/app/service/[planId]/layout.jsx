import { notFound } from "next/navigation";
import { servicecontent } from "@/features/service/constants/servicecontent";

export async function generateMetadata({ params }) {
    const { planId } = await params;
    const plan = servicecontent.find((plan) => plan.id == planId);
    if (!plan) {
        notFound();
    }

    return {
    title: `${plan.name} | Missie's portfolio`,
    description: plan.catch,
  };
}

function ServiceDetailLayout({ children }) {
  return <>{children}</>;
}

export default ServiceDetailLayout;
