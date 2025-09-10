import './App.css';
import {BrowserRouter as Router, Routes,Route} from "react-router-dom";
import Dashboard from "./components/Dashboard";
import ManageCampaigns from "./components/ManageCampaigns";
import AddCampaign from "./components/AddCampaign";
import AddTemplate from "./components/AddTemplate";
import ManageTemplates from "./components/ManageTemplates";
import AddContactList from "./components/AddContactList";
import ManageContactList from "./components/ManageContactList";
import AddSMTPRecord from "./components/AddSMTPRecord";
function App() {
  return (
      <>
          <Router>
              <Routes>
                  <Route path='/dashboard' element={<Dashboard/>}/>
                  <Route path='/add-campaign' element={<AddCampaign/>}/>
                  <Route path='/manage-campaigns' element={<ManageCampaigns/>}/>
                  <Route path='/add-template' element={<AddTemplate/>}/>
                  <Route path='/manage-templates' element={<ManageTemplates/>}/>
                  <Route path='/add-contact-list' element={<AddContactList/>}/>
                  <Route path='/manage-contact-list' element={<ManageContactList/>}/>
                  <Route path='/add-smtp-record' element={<AddSMTPRecord/>}/>

              </Routes>
          </Router>
      </>

  );
}

export default App;
