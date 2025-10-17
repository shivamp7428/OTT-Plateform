
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hindi from './Hindi';


const All = () => {


  return (
    <Router>
     
      <div className="pl-25 bg-black  text-white">
        <Routes>
          <Route path="/Music/Hindi" element={<Hindi />} />
        </Routes>
       </div>
    </Router>
  );
};

export default All;
