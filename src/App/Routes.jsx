import React from 'react';
import { Router, Switch, Route, Redirect } from 'react-router-dom';

import history from 'browserHistory';
import Project from 'Project';
import Authenticate from 'Auth/Authenticate';
import { PageLoader, PageError } from 'shared/components';
import CreateProject from './createProject/index';
import { useProject } from '../shared/hooks/useProject';

const Routes = () => {
  // const { projects } = useProject()
  // if (projects.length == 0) return <PageLoader />;
  return (
    <Router history={history}>
      <Switch>
        {/* <Redirect exact path="/" component={PageError} /> */}
        <Route path="/authenticate" component={Authenticate} />
        <Route path="/project/:id" component={Project} />
        <Route path="/create/project" component={CreateProject} />
        <Route component={PageError} />
      </Switch>
    </Router>
  )
}


export default Routes;
