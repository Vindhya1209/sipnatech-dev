import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrolltoTop";
import Index from "./pages/Index";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import Courses from "./pages/Courses";
import Services from "./pages/Services";
import SearchResults from "./pages/SearchResults";
import IBMCertification from "./pages/IBMCertification";
import MicrosoftCertification from "./pages/MicrosoftCertification";
import DataScienceCourse from "./pages/courses/DataScienceCourse";
import AiMlCourse from "./pages/courses/AiMlCourse";
import AwsCourse from "./pages/courses/AwsCourse";
import DigitalMarketingCourse from "./pages/courses/DigitalMarketingCourse";
import TableauCourse from "./pages/courses/TableauCourse";
import PowerBICourse from "./pages/courses/PowerBICourse";
import PythonFoundationsCourse from "./pages/courses/PythonFoundationsCourse";
import MLPythonCourse from "./pages/courses/MLPythonCourse";
import AdvancedPythonCourse from "./pages/courses/AdvancedPythonCourse";
import BusinessAnalyticsCourse from "./pages/courses/BusinessAnalyticsCourse";
import ProjectManagementCourse from "./pages/courses/ProjectManagementCourse";
import AzureDataEngineerCourse from "./pages/courses/AzureDataEngineerCourse";
//import AzureDevops from "./pages/courses/a"
import FullStackCourse from "./pages/courses/FullStackCourse";
import TestingCourse from "./pages/courses/TestingCourse";
import SalesforceCourse from "./pages/courses/SalesforceCourse";
import CyberSecurityCourse from "./pages/courses/CyberSecurityCourse";
import CPCMedicalCodingCourse from "./pages/courses/CPCMedicalCodingCourse";
import SASClinicalCourse from "./pages/courses/SASClinicalCourse";
import AICourse from "./pages/courses/AICourse";
import GenAICourse from "./pages/courses/GenAICourse";
import PromptEngineeringCourse from "./pages/courses/PromptEngineeringCourse";
import ChatGPTCourse from "./pages/courses/ChatGPTCourse";
import DataAnalyticsCourse from "./pages/courses/DataAnalyticsCourse";
import BusinessIntelligenceCourse from "./pages/courses/BusinessIntelligenceCourse";
import BusinessAnalysisCourse from "./pages/courses/BusinessAnalysisCourse";
import TallyCourse from "./pages/courses/TallyCourse";
import MatlabCourse from "./pages/courses/MatlabCourse";
import IoTCourse from "./pages/courses/IoTCourse";
import PCBDesignCourse from "./pages/courses/PCBDesignCourse";
import EmbeddedSystemsCourse from "./pages/courses/EmbeddedSystemsCourse";
import RoboticsMLCourse from "./pages/courses/RoboticsMLCourse";
import SixSigmaGreenBeltCourse from "./pages/courses/SixSigmaGreenBeltCourse";
import SixSigmaBlackBeltCourse from "./pages/courses/SixSigmaBlackBeltCourse";
import CProgrammingCourse from "./pages/courses/CProgrammingCourse";
import CppProgrammingCourse from "./pages/courses/CppProgrammingCourse";
import JavaProgrammingCourse from "./pages/courses/JavaProgrammingCourse";
import NotFound from "./pages/NotFound";
import Projects from "./pages/Projects";
import Workshop from "./pages/Workshop";
import AzureDataBricksCourse from "./pages/courses/AzureDataBricksCourse";
import AzureDevOpsCourse from "./pages/courses/AzureDevOpsCourse";
import DataScienceWithAI from "./pages/courses/DataScienceWithAI";
import AwsDevOpsOpenAI  from "./pages/courses/AwsDevOpsOpenAI "
import CRTProgram from "./pages/CRTProgram";
import CustomCursor from "@/components/CustomCursor";
import FullStackPython from "./pages/courses/FullStackPython";
import FullStackWebDevelopment from "./pages/courses/FullStackWebDevelopment";
import FullStackJava from "./pages/courses/FullStackJava";
import DSA from "./pages/courses/DSA";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      {/* <CustomCursor /> */}
      <Toaster />
      <Sonner />
      <BrowserRouter>
       <ScrollToTop /> {/* ✅ Automatically scrolls to top on route change */}
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
           <Route path="/crt" element={<CRTProgram />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/workshop" element={<Workshop />} />
          <Route path="/services" element={<Services />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/ibm-certification" element={<IBMCertification />} />
          <Route path="/microsoft-certification" element={<MicrosoftCertification />} />
          <Route path="/courses/data-science" element={<DataScienceCourse />} />
          <Route path="/courses/data-science-ai" element={<DataScienceWithAI />} />
          <Route path="/courses/ai-ml" element={<AiMlCourse />} />
          <Route path="/courses/aws" element={<AwsCourse />} />
          <Route path="/courses/aws-devOps" element={<AwsDevOpsOpenAI />} />
          <Route path="/courses/digital-marketing" element={<DigitalMarketingCourse />} />
          <Route path="/courses/tableau" element={<TableauCourse />} />
          <Route path="/courses/power-bi" element={<PowerBICourse />} />
          <Route path="/courses/python-foundations" element={<PythonFoundationsCourse />} />
          <Route path="/courses/full-stack-python" element={<FullStackPython />} />
          <Route path="/courses/full-stack-web" element={<FullStackWebDevelopment />} />
          <Route path="/courses/full-stack-java" element={<FullStackJava />} />
          <Route path="/courses/dsa" element={<DSA />} />
          <Route path="/courses/ml-python" element={<MLPythonCourse />} />
          <Route path="/courses/advanced-python" element={<AdvancedPythonCourse />} />
          <Route path="/courses/business-analytics" element={<BusinessAnalyticsCourse />} />
          <Route path="/courses/project-management" element={<ProjectManagementCourse />} />
          <Route path="/courses/azure" element={<AzureDataEngineerCourse />} />
          <Route path="/courses/azure-bricks" element={<AzureDataBricksCourse />} />
          <Route path="/courses/azure-devOps" element={<AzureDevOpsCourse />} />
          <Route path="/courses/full-stack" element={<FullStackCourse />} />
          <Route path="/courses/testing" element={<TestingCourse />} />
          <Route path="/courses/salesforce" element={<SalesforceCourse />} />
          <Route path="/courses/cyber-security" element={<CyberSecurityCourse />} />
          <Route path="/courses/cpc-medical-coding" element={<CPCMedicalCodingCourse />} />
          <Route path="/courses/sas-clinical" element={<SASClinicalCourse />} />
          {/* <Route path="/courses/ai" element={<AICourse />} /> */}
          <Route path="/courses/gen-ai" element={<GenAICourse />} />
          <Route path="/courses/prompt-engineering" element={<PromptEngineeringCourse />} />
          <Route path="/courses/chatgpt" element={<ChatGPTCourse />} />
          <Route path="/courses/data-analytics" element={<DataAnalyticsCourse />} />
          <Route path="/courses/business-intelligence" element={<BusinessIntelligenceCourse />} />
          <Route path="/courses/business-analysis" element={<BusinessAnalysisCourse />} />
          <Route path="/courses/tally" element={<TallyCourse />} />
          <Route path="/courses/matlab" element={<MatlabCourse />} />
          <Route path="/courses/iot" element={<IoTCourse />} />
          <Route path="/courses/pcb-design" element={<PCBDesignCourse />} />
          <Route path="/courses/embedded-systems" element={<EmbeddedSystemsCourse />} />
          <Route path="/courses/robotics-ml" element={<RoboticsMLCourse />} />
              <Route path="/courses/six-sigma-green-belt" element={<SixSigmaGreenBeltCourse />} />
              <Route path="/courses/six-sigma-black-belt" element={<SixSigmaBlackBeltCourse />} />
              <Route path="/courses/c-programming" element={<CProgrammingCourse />} />
              <Route path="/courses/cpp-programming" element={<CppProgrammingCourse />} />
              <Route path="/courses/java-programming" element={<JavaProgrammingCourse />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
