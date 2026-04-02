import { withAuth, withAuthServerSideProps } from "@/lib/with-auth";

function NewDriverLicensePage() {
  return null;
}

export default withAuth(NewDriverLicensePage);

export const getServerSideProps = withAuthServerSideProps({
  getServerSideProps: async () => ({
    redirect: {
      destination: "/customers",
      permanent: false,
    },
  }),
});
