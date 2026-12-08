import React, { Fragment, useState } from 'react';
import { Link, useRouteMatch } from 'react-router-dom';

import { sortByNewest } from 'shared/utils/javascript';
import { IssueTypeIcon } from 'shared/components';

import NoResultsSVG from './NoResultsSvg';
import {
  IssueSearch,
  SearchInputCont,
  SearchInputDebounced,
  SearchIcon,
  SearchSpinner,
  Issue,
  IssueData,
  IssueTitle,
  IssueTypeId,
  SectionTitle,
  NoResults,
  NoResultsTitle,
  NoResultsTip,
} from './Styles';



const ProjectIssueSearch = ({ project }) => {
  const [isLoading, setIsLoading] = useState(false)
  const [isSearchTermEmpty, setIsSearchTermEmpty] = useState(true);

  const [data, setData] = useState(project.issues)

  const recentIssues = sortByNewest(project.issues, 'createdAt').slice(0, 10);

  const handleSearchChange = value => {
    setIsLoading(true)
    const searchTerm = value.trim().toLocaleLowerCase();

    setIsSearchTermEmpty(!searchTerm);

    if (searchTerm) {
      setData(project.issues.filter(i => i.title.trim().toLocaleLowerCase().includes(searchTerm)))
    }
    setIsLoading(false)
  };

  return (
    <IssueSearch>
      <SearchInputCont>
        <SearchInputDebounced
          autoFocus
          placeholder="Search issues by summary..."
          onChange={handleSearchChange}
        />
        <SearchIcon type="search" size={22} />
        {isLoading && <SearchSpinner />}
      </SearchInputCont>

      {isSearchTermEmpty && recentIssues.length > 0 && (
        <Fragment>
          <SectionTitle>Recent Issues</SectionTitle>
          {recentIssues.map(renderIssue)}
        </Fragment>
      )}

      {!isSearchTermEmpty && data.length > 0 && (
        <Fragment>
          <SectionTitle>Matching Issues</SectionTitle>
          {data.map(renderIssue)}
        </Fragment>
      )}

      {!isSearchTermEmpty && !isLoading && data.length === 0 && (
        <NoResults>
          <NoResultsSVG />
          <NoResultsTitle>We couldn&apos;t find anything matching your search</NoResultsTitle>
          <NoResultsTip>Try again with a different term.</NoResultsTip>
        </NoResults>
      )}
    </IssueSearch>
  );
};

const renderIssue = issue => {
  const match = useRouteMatch()
  return (
    <Link key={issue.id} to={`${match.url}/board/issues/${issue.id}`}>
      <Issue>
        <IssueTypeIcon type={issue.type} size={25} />
        <IssueData>
          <IssueTitle>{issue.title}</IssueTitle>
          <IssueTypeId>{`${issue.type}-${issue.id}`}</IssueTypeId>
        </IssueData>
      </Issue>
    </Link>
  )
};


export default ProjectIssueSearch;
