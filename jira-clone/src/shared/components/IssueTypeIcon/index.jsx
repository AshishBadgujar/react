import React from 'react';
import { TypeIcon } from './Styles';



const IssueTypeIcon = ({ type, ...otherProps }) => (
  <TypeIcon type={type} color={type} size={18} {...otherProps} />
);


export default IssueTypeIcon;
