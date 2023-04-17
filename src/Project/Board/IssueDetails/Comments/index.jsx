import React from 'react';

import { sortByNewest } from 'shared/utils/javascript';

import Create from './Create';
import Comment from './Comment';
import { Comments, Title } from './Styles';


const ProjectBoardIssueDetailsComments = ({ issue }) => (
  <Comments>
    <Title>Comments</Title>
    <Create issueId={issue.id} />

    {sortByNewest(issue.comments, 'createdAt').map(comment => (
      <Comment issueId={issue.id} key={comment.id} comment={comment} />
    ))}
  </Comments>
);


export default ProjectBoardIssueDetailsComments;
