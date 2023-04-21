import React from 'react';

import { ErrorPage, ErrorPageInner, ErrorBox, StyledIcon, Title } from './Styles';
import { useProject } from '../../hooks/useProject';
import { Select } from 'shared/components';
import { useHistory } from 'react-router-dom'

const PageError = () => {
  const history = useHistory()
  const { setProjectId } = useProject()
  function handleChange(value) {
    setProjectId(value)
    history.push(`/project/${value}`)
  }
  return (
    <ErrorPage>
      <ErrorPageInner>
        <ErrorBox>
          <Title>Select Project</Title>
          <Select name="project" label="Select Project" options={projectOptions} onChange={(value) => handleChange(value)} />
        </ErrorBox>
      </ErrorPageInner>
    </ErrorPage>
  );
}
const projectOptions = [
  {
    value: "122605",
    label: "Curent"

  },
  {
    value: "sbdf",
    label: "Ashish"
  },
  {
    value: "id",
    label: "Bhargav"
  },
]
export default PageError;
