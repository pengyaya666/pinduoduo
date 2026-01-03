import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import AboutView from '../views/AboutView.vue';
import login from '@/views/login.vue';
import register from '@/views/register.vue';
import jobDetail from '@/views/home/jobDetail.vue';
import collection from '@/views/user/collection.vue';
import createResume from '@/views/user/createResume.vue';
import follow from '@/views/user/follow.vue';
import myInterview from '@/views/user/myInterview.vue';
import resumeDetail from '@/views/user/resumeDetail.vue';
import job from '@/views/job.vue'
import companyExamine from '@/views/admin/companyExamine.vue'
import companyExaminePass from '@/views/admin/companyExamine-pass.vue'
import companyExamineFail from '@/views/admin/companyExamine-fail.vue'
import categoryAdd from '@/views/admin/categoryAdd.vue'
import categoryList from '@/views/admin/categoryList.vue'
import categoryEdit from '@/views/admin/category-edit.vue'
import positionCreate from '@/views/hr/position-create.vue'
import positionList from '@/views/hr/positionList.vue'
import companyModify from '@/views/hr/company-modify.vue'
import applcation from '@/views/hr/applcation.vue'
import applicationPass from '@/views/hr/application-pass.vue'
import applicationFail from '@/views/hr/application-fail.vue'
import interviewManage from '@/views/hr/interviewManage.vue'
import interviewPass from '@/views/hr/interview-pass.vue'
const routes = [{
        path: '/login',
        name: 'login',
        component: login,
    }, ,
    {
        path: '/',
        name: 'home',
        component: HomeView,
    },
    {
        path: '/about',
        name: 'about',
        component: AboutView,
        children: [{
                path: 'collection',
                name: 'collection',
                component: collection,
            },
            {
                path: 'createResume',
                name: 'createResume',
                component: createResume,
            },
            {
                path: 'follow',
                name: 'follow',
                component: follow,
            },
            {
                path: 'myInterview',
                name: 'myInterview',
                component: myInterview,
            },
            {
                path: 'resumeDetail',
                name: 'resumeDetail',
                component: resumeDetail,
            },
            {
                path: 'job',
                name: 'job',
                component: job,
            },
            {
                path: 'companyExamine',
                name: 'companyExamine',
                component: companyExamine,
            },
            {
                path: 'companyExaminePass',
                name: 'companyExaminePass',
                component: companyExaminePass,
            },
            {
                path: 'companyExamineFail',
                name: 'companyExamineFail',
                component: companyExamineFail,
            },
            {
                path: 'categoryAdd',
                name: 'categoryAdd',
                component: categoryAdd,
            },
            {
                path: 'categoryList',
                name: 'categoryList',
                component: categoryList,
            },
            {
                path: 'categoryEdit',
                name: 'categoryEdit',
                component: categoryEdit,
            },
            {
                path: 'positionCreate',
                name: 'positionCreate',
                component: positionCreate,
            },
            {
                path: 'positionList',
                name: 'positionList',
                component: positionList,
            },
            {
                path: 'companyModify',
                name: 'companyModify',
                component: companyModify,
            },
            {
                path: 'applcation',
                name: 'applcation',
                component: applcation,
            },
            {
                path: 'applicationPass',
                name: 'applicationPass',
                component: applicationPass,
            },
            {
                path: 'applicationFail',
                name: 'applicationFail',
                component: applicationFail,
            },
            {
                path: 'interviewManage',
                name: 'interviewManage',
                component: interviewManage,
            },
            {
                path: 'interviewPass',
                name: 'interviewPass',
                component: interviewPass,
            },
        ]
    },
    {
        path: '/register',
        name: 'register',
        component: register,
    },
    {
        path: '/jobDetail',
        name: 'jobDetail',
        component: jobDetail,
    },
];


const router = createRouter({
    history: createWebHistory(process.env.BASE_URL),
    routes,
});

export default router;