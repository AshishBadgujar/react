import React, { useEffect } from 'react';

import { ErrorPage, ErrorPageInner, ErrorBox, StyledIcon, Title } from './Styles';
import { useProject } from '../../hooks/useProject';
import { Select } from 'shared/components';
import { useHistory } from 'react-router-dom'

const PageError = () => {
  const history = useHistory()
  const { setProjectId, projects, data } = useProject()

  useEffect(() => {
    // if (data) history.push(`/project/${data.id}`)
  }, [data])

  const projectOptions = projects.map(item => {
    return { value: item.id, label: item.name }
  })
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

export default PageError;
