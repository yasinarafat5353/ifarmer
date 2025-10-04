import Banner from "@/components/layout/Banner";
import Contact02Page from "@/components/layout/Contact";
import AbuotPage from "./Abuot";
import Agricultural from "./Agricultural";



function IndexPage() {


    return (
         <div >
                <Banner />
                <Agricultural/>
                <AbuotPage/>
                <Contact02Page/>

        </div>
    );
}

export default IndexPage;