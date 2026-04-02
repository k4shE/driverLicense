import { withAuth, withAuthServerSideProps } from "@/lib/with-auth";

function DashboardPage() {
  return null;
}

export default withAuth(DashboardPage);

export const getServerSideProps = withAuthServerSideProps({
  getServerSideProps: async () => ({
    redirect: {
      destination: "/customers",
      permanent: false,
    },
  }),
});
