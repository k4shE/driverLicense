import { withAuth, withAuthServerSideProps } from "@/lib/with-auth";

function DriverLicenseDetailPage() {
  return null;
}

export default withAuth(DriverLicenseDetailPage);

export const getServerSideProps = withAuthServerSideProps({
  getServerSideProps: async () => ({
    redirect: {
      destination: "/customers",
      permanent: false,
    },
  }),
});
