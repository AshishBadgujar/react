import React, { Fragment, useEffect, useState } from 'react';

import { PageError, CopyLinkButton, Button, AboutTooltip } from 'shared/components';

import Loader from './Loader';
import Type from './Type';
import Delete from './Delete';
import Title from './Title';
import Description from './Description';
import Comments from './Comments';
import Status from './Status';
import AssigneesReporter from './AssigneesReporter';
import Priority from './Priority';
import EstimateTracking from './EstimateTracking';
import Dates from './Dates';
import { TopActions, TopActionsRight, Content, Left, Right } from './Styles';
import { useProject } from 'shared/hooks/useProject';


const ProjectBoardIssueDetails = ({
  issueId,
  projectUsers,
  modalClose,
}) => {

  const { data, optimisticUpdate, fetchIssue } = useProject()
  const [issue, setIssue] = useState(fetchIssue(issueId))

  if (!issue) return <Loader />;

  useEffect(() => {
    setIssue(fetchIssue(issueId))
  }, [data])

  const updateIssue = updatedFields => {
    optimisticUpdate(issueId, {
      updatedFields,
      currentFields: issue,
    });
  };

  return (
    <Fragment>
      <TopActions>
        <Type issue={issue} updateIssue={updateIssue} />
        <TopActionsRight>
          {/* <AboutTooltip
            renderLink={linkProps => (
              <Button icon="feedback" variant="empty" {...linkProps}>
                Give feedback
              </Button>
            )}
          /> */}
          <CopyLinkButton variant="empty" />
          <Delete issue={issue} modalClose={modalClose} />
          <Button icon="close" iconSize={24} variant="empty" onClick={modalClose} />
        </TopActionsRight>
      </TopActions>
      <Content>
        <Left>
          <Title issue={issue} updateIssue={updateIssue} />
          <Description issue={issue} updateIssue={updateIssue} />
          <Comments issue={issue} fetchIssue={fetchIssue} />
        </Left>
        <Right>
          <Status issue={issue} updateIssue={updateIssue} />
          <AssigneesReporter issue={issue} updateIssue={updateIssue} projectUsers={projectUsers} />
          <Priority issue={issue} updateIssue={updateIssue} />
          <EstimateTracking issue={issue} updateIssue={updateIssue} />
          <Dates issue={issue} />
        </Right>
      </Content>
    </Fragment>
  );
};


export default ProjectBoardIssueDetails;
