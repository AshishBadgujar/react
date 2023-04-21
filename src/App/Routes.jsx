import React from 'react';
import { Router, Switch, Route, Redirect } from 'react-router-dom';

import history from 'browserHistory';
import Project from 'Project';
import Authenticate from 'Auth/Authenticate';
import PageError from 'shared/components/PageError';
import CreateProject from './createProject/index';
import { useProject } from 'shared/hooks/useProject';

const Routes = () => {
  const { currentProject } = useProject()
  console.log("psi", currentProject)
  return (
    <Router history={history}>
      <Switch>
        <Redirect exact from="/" to={`/project/${currentProject}`} />
        <Route path="/authenticate" component={Authenticate} />
        <Route path={`/project/${currentProject}`} component={Project} />
        <Route path="/create-project" component={CreateProject} />
        <Route component={PageError} />
      </Switch>
    </Router>
  )
}


export default Routes;
