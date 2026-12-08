import React from 'react';

import { formatDateTimeConversational } from 'shared/utils/dateTime';

import { Dates } from './Styles';



const ProjectBoardIssueDetailsDates = ({ issue }) => (
  <Dates>
    <div>Created at {formatDateTimeConversational(issue.createdAt)}</div>
    <div>Updated at {formatDateTimeConversational(issue.updatedAt)}</div>
  </Dates>
);


export default ProjectBoardIssueDetailsDates;
