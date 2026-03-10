"use client";

import Link from "next/link";
import { UserType } from "@/types";
import styled from "styled-components";
import { useEffect, useState } from "react";

const PageWrapper = styled.div`
  padding: 1.5rem 0.5rem;
  font-size: 1.25rem;
`;

const Title = styled.h1`
  font-size: 1.75rem;
  margin-bottom: 1rem;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid #ddd;
  background-color: #fff;
`;

const TableHead = styled.thead`
  background-color: #f5f5f5;
`;

const TableRow = styled.tr`
  &:nth-child(even) {
    background-color: #fafafa;
  }

  &:hover {
    background-color: #f0f8ff;
  }
`;

const TableHeader = styled.th`
  padding: 12px;
  border: 1px solid #ddd;
  text-align: left;
  font-weight: 600;
`;

const TableCell = styled.td`
  padding: 12px;
  border: 1px solid #ddd;
`;

const StyledLink = styled(Link)`
  text-decoration: underline;
  font-style: italic;
  color: #0070f3;

  &:hover {
    color: #0051aa;
  }
`;

const UsersListPage = () => {
  const [users, setUsers] = useState<UserType[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }

        const data: UserType[] = await res.json();
        setUsers(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUsers();
  }, []);

  return (
    <PageWrapper>
      <Title>Client Side Rendering</Title>

      <StyledTable>
        <TableHead>
          <tr>
            <TableHeader>Id</TableHeader>
            <TableHeader>Name</TableHeader>
            <TableHeader>Username</TableHeader>
            <TableHeader>Email</TableHeader>
          </tr>
        </TableHead>

        <tbody>
          {users.slice(0, 10).map((u) => (
            <TableRow key={u.id}>
              <TableCell>{u.id}</TableCell>
              <TableCell>
                <StyledLink href={`/users/${u.id}`}>
                  {u.name}
                </StyledLink>
              </TableCell>
              <TableCell>{u.username}</TableCell>
              <TableCell>{u.email}</TableCell>
            </TableRow>
          ))}
        </tbody>
      </StyledTable>
    </PageWrapper>
  );
};

export default UsersListPage;
