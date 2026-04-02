import { withAuth, withAuthServerSideProps } from "@/lib/with-auth";

function DriverLicensesPage() {
  return null;
}

export default withAuth(DriverLicensesPage);

export const getServerSideProps = withAuthServerSideProps({
  getServerSideProps: async () => ({
    redirect: {
      destination: "/customers",
      permanent: false,
    },
  }),
});
