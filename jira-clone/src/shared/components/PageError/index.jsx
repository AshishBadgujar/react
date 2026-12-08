import React, { useEffect } from 'react';
import { ErrorPage, ErrorPageInner, ErrorBox, Title } from './Styles';
import { useProject } from '../../hooks/useProject';
import { Select } from 'shared/components';
import fireStore from 'shared/utils/services';
import { useHistory } from 'react-router-dom'

const PageError = () => {
  const history = useHistory()
  const { setProjectId, setProjects, projects } = useProject()

  useEffect(() => {
    async function fetchData() {
      let res = await fireStore.getProjects()
      setProjects(res)
      console.log("all projects=", res)
    }
    fetchData()
  }, [])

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
