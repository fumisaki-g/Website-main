EARTH ARCHITECTURE
Version: 2.0 Final

System Overview
Earth เป็นระบบเว็บไซต์ส่วนบุคคลในรูปแบบ

Personal Knowledge Institution

หรือ

Digital Knowledge Center

ที่ทำหน้าที่เป็นศูนย์กลางรวบรวมข้อมูล ความรู้ กิจกรรม ผลงาน และโครงการของเจ้าของระบบ

มีรูปแบบการนำเสนอคล้ายเว็บไซต์มหาวิทยาลัย สถาบันการศึกษา หรือองค์กรทางวิชาการ

System Layers
Frontend │ ├─ HTML5 ├─ CSS3 └─ JavaScript

Backend │ └─ Google Apps Script

Database │ └─ Google Sheets

Storage │ └─ Google Drive

User Roles
Guest

Member

Teacher

Admin

Permission Matrix
Home

Guest ✅ Member ✅ Teacher ✅ Admin ✅

News

Guest ✅ Member ✅ Teacher ✅ Admin ✅

Activities

Guest ✅ Member ✅ Teacher ✅ Admin ✅

Projects

Guest ❌ Member ✅ Teacher ✅ Admin ✅

Achievements

Guest ❌ Member ✅ Teacher ✅ Admin ✅

Knowledge Center

Guest ❌ Member ✅ Teacher ✅ Admin ✅

About Earth

Guest ❌ Member ✅ Teacher ✅ Admin ✅

Suggestions

Guest ❌ Member ✅ Teacher ✅ Admin ✅

Academic Documents

Guest ❌ Member ❌ Teacher ✅ Admin ✅

Admin Dashboard

Guest ❌ Member ❌ Teacher ❌ Admin ✅

Main Pages
Home

News

Activities

Projects

Achievements

Knowledge Center

About Earth

Search Center

Login

Request Access

Admin Dashboard

Home Structure
หน้าแรกของเว็บไซต์

ประกอบด้วย

Hero Banner

Latest News

Latest Activities

Current Projects

Latest Achievements

Announcements

Member Count

System Statistics

News Module
ใช้เก็บ

ข่าวสาร

ประกาศ

ข้อมูลประชาสัมพันธ์

Activities Module
ใช้เก็บ

กิจกรรมที่ Earth เข้าร่วม

ตัวอย่าง

อบรม
สัมมนา
Hackathon
จิตอาสา
กิจกรรมมหาวิทยาลัย
งานแข่งขัน
Fields

activityId

title

description

category

location

date

coverImage

attachments

driveFolderUrl

Projects Module
ใช้เก็บ

โครงการที่อยู่ระหว่างวางแผนหรือกำลังพัฒนา

ตอบคำถาม

"Earth กำลังทำอะไรอยู่"

Project Status

Planning

Developing

Testing

ห้ามเก็บ

Completed

Archived

เมื่อโครงการเสร็จสมบูรณ์

Admin จะย้ายรายการออกจาก Projects

และสร้างรายการใหม่ใน Achievements

Fields

projectId

title

description

status

progress

technology

githubUrl

demoUrl

fileUrl

coverImage

createdAt

updatedAt

Achievements Module
ใช้เก็บ

ผลงานที่ทำสำเร็จแล้ว

ตัวอย่าง

เว็บไซต์
แอปพลิเคชัน
งานวิจัย
ผลงานการแข่งขัน
ระบบสารสนเทศ
Achievement Origin System

ผลงานทุกชิ้นต้องมีแหล่งที่มา

Source Types

Project

Activity

Education

Research

Manual

ตัวอย่าง

[PROJECT] Earth Platform

[ACTIVITY] Hackathon Winner

[EDUCATION] AI Certificate

Fields

achievementId

title

description

sourceType

sourceId

image

attachment

date

tags

Knowledge Center Module
หัวใจหลักของระบบ

ใช้เก็บองค์ความรู้ทั้งหมดของ Earth

ตัวอย่าง

Articles
Notes
Guides
Documentation
Presentation
Report
Research
Source Code
Certificate
Learning Resources
Fields

knowledgeId

title

category

content

fileUrl

tags

createdAt

updatedAt

About Earth Module
ข้อมูลเจ้าของระบบ

ประกอบด้วย

Profile

Biography

Education

Skills

Interests

Goals

Vision

Mission

Contact Information

Suggestions Module
สำหรับสมาชิกและอาจารย์เท่านั้น

Guest ไม่สามารถใช้งานได้

ใช้สำหรับ

ข้อเสนอแนะ
ข้อคิดเห็น
คำแนะนำ
Academic Review
Fields

suggestionId

userId

role

title

message

status

createdAt

Search Center
ค้นหาข้อมูลจากทุกหมวดพร้อมกัน

ประกอบด้วย

News

Activities

Projects

Achievements

Knowledge Center

Authentication Flow
Visitor

↓

Request Access

↓

Pending

↓

Admin Review

↓

Approved

↓

Login

↓

Access System

Account Status
Pending

Approved

Rejected

Suspended

Admin Dashboard
Overview

News Management

Activities Management

Projects Management

Achievements Management

Knowledge Management

Suggestions Management

Users Management

Teacher Management

File Management

System Settings

Analytics

Logs

Google Sheet Structure
Google Sheet File

EARTH_DATABASE

Tabs

Users

News

Activities

Projects

Achievements

Knowledge

Files

Suggestions

Settings

Logs

Statistics

Users Sheet
userId

fullName

email

username

passwordHash (SHA-256 hex; never store plaintext passwords)

role

status

createdAt

lastLogin

Files Sheet
fileId

title

url

category

visibility

createdAt

Settings Sheet
siteTitle

siteDescription

logoUrl

bannerUrl

primaryColor

secondaryColor

themeMode

footerText

Logs Sheet
logId

userId

action

module

timestamp

Statistics Sheet
totalMembers

totalActivities

totalProjects

totalAchievements

totalKnowledgeItems

updatedAt

File Storage Policy
ไฟล์ทั้งหมดเก็บบน Google Drive

รองรับ

PDF

DOCX

XLSX

PPTX

ZIP

PNG

JPG

WEBP

Google Sheets เก็บเฉพาะ

Metadata

File URL

Reference Data

Activity Image Policy
รูปภาพกิจกรรมจริงทั้งหมดเก็บบน Google Drive

หน้าเว็บไซต์แสดงเฉพาะ

Cover Image

หรือ

3-5 ภาพหลัก

เพื่อรักษาความเร็วของเว็บไซต์

Dynamic Settings System
เว็บไซต์สามารถดึงค่าจาก Google Sheets เพื่อปรับเปลี่ยนได้

เช่น

สีเว็บไซต์

โลโก้

Banner

Footer

ข้อความประชาสัมพันธ์

โดยไม่ต้องแก้ไข Source Code

Security Policy
Password Hashing

Role Based Access Control

Protected Page Access

Session Validation

Activity Logging

Admin Approval Required

Google Drive Access Control

Design Direction
Modern University Website

Knowledge Institution

Professional Appearance

Clean Layout

Responsive Design

Mobile Friendly

Fast Loading

Data Oriented

Long-Term Vision
Earth จะทำหน้าที่เป็น

Knowledge Archive

Personal Institution

Digital Portfolio

Academic Repository

ตลอดระยะเวลาการศึกษาและการทำงานของเจ้าของระบบ

โดยรวบรวม

กิจกรรม
ผลงาน
โครงการ
ความรู้
เอกสาร
ประวัติการพัฒนา
ไว้ในระบบเดียวอย่างเป็นระเบียบและสามารถขยายต่อได้ในอนาคต