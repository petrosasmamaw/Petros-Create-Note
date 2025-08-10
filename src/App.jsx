import {BrowserRouter as Router, Route, Switch} from 'react-router-dom';
import Navbar from './navbar';
import Home from './Home';
import Create from './Create';
import BlogDetails from './BlogDetails';



function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Switch>
          <Route exact path="/"><Home /></Route>
          <Route path="/create" ><Create /></Route>
          <Route path="/blogs/:id" ><BlogDetails /></Route>
        </Switch>
      </div>
    </Router>
  );
}


export default App;