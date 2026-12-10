import {FormManager} from "../../../Core/js/form";
import {Ajax} from "../../../Core/js/ajax";
import {pageManager} from "../../../Core/js/pageManager";
import {DatasourceAjax} from "../../../Core/js/datasourceAjax";
import {t} from "../../i18n.xml";
import {t as TCommonBase} from "../../../CommonBase/i18n.xml";
import {ObjectsList} from "../../../Core/js/ObjectsList/objectsList";
import {Permissions} from "../../../Core/js/permissions";

export class index {
    constructor(page, data) {
        const container = page.querySelector('.page-VisitLog-list .container');
        let datasource = new DatasourceAjax('VisitLog', 'getTable', ['VisitLog', 'VisitLog'], null, 'updateMultiple', true);
        let objectsList = new ObjectsList(datasource);
        objectsList.changeInfiniteScrollEnabled(true);
        objectsList.allowTableEdit = true;
        objectsList.columns = [];
        objectsList.columns.push({
            name: t('VisitLog.added'),
            dataName: 'added',
            sortName: 'added',
            width: 100,
            widthGrow: 1,
            isFilter: true
        });
        objectsList.columns.push({
            name: t('VisitLog.project'),
            dataName: 'project_id',
            sortName: 'project_id',
            width: 50,
            widthGrow: 0.5,
            isFilter: true
        });
        objectsList.columns.push({
            name: t('VisitLog.userAgent'),
            dataName: 'userAgent',
            sortName: 'userAgent',
            width: 100,
            widthGrow: 1,
            isFilter: true
        });
        objectsList.columns.push({
            name: t('VisitLog.ipAddress'),
            dataName: 'ipAddress',
            sortName: 'ipAddress',
            width: 100,
            widthGrow: 1,
            isFilter: true
        });
        objectsList.columns.push({
            name: t('VisitLog.url'),
            dataName: 'url',
            sortName: 'url',
            width: 100,
            widthGrow: 2,
            isFilter: true
        });
        objectsList.columns.push({
            name: t('VisitLog.type'),
            dataName: 'type',
            sortName: 'type',
            width: 100,
            widthGrow: 1
        });
        objectsList.columns.push({
            name: t('VisitLog.botProbability'),
            dataName: 'botProbability',
            sortName: 'botProbability',
            width: 50,
            widthGrow: 0.5,
            isFilter: true,
            content: x => Math.round(x.botProbability * 100) + '%'
        });
        objectsList.columns.push({
            name: t('VisitLog.userIdentifier'),
            dataName: 'userIdentifier',
            sortName: 'userIdentifier',
            width: 100,
            widthGrow: 1,
            isFilter: true
        });
        objectsList.columns.push({
            name: t('VisitLog.sessionIdentifier'),
            dataName: 'sessionIdentifier',
            sortName: 'sessionIdentifier',
            width: 100,
            widthGrow: 1,
            isFilter: true
        });
        objectsList.columns.push({
            name: t('VisitLog.pageOpenIdentifier'),
            dataName: 'pageOpenIdentifier',
            sortName: 'pageOpenIdentifier',
            width: 100,
            widthGrow: 1,
            isFilter: true
        });
        objectsList.columns.push({
            name: t('VisitLog.extraLogsCount'),
            dataName: 'extraLogsCount',
            sortName: 'extraLogsCount',
            width: 50,
            widthGrow: 0.5,
            isFilter: true
        });
        objectsList.generateActions = (rows, mode) => {
            let ret = [];
            if (rows.length == 1) {
                if (Permissions.can('VisitLog', 'show')) {
                    ret.push({
                        name: TCommonBase("show"),
                        icon: 'icon-show',
                        href: "/VisitLog/show/" + rows[0].id,
                        action: "show",
                        main: true
                    });
                }
            }
            return ret;
        }
        objectsList.hiddenColumns.add('userIdentifier')
        objectsList.hiddenColumns.add('sessionIdentifier')
        objectsList.hiddenColumns.add('pageOpenIdentifier')
        objectsList.sort={col:'added', desc:true};
        container.append(objectsList);
        objectsList.paramsInUrl = true;
        objectsList.refresh();
    }
}

export class edit {
    constructor(page, data) {
        let form = new FormManager(page.querySelector('form'));
        form.loadSelects(data.selects);
        form.load(data.VisitLog);

        form.submit = async newData => {
            await Ajax.VisitLog.update(newData);
            pageManager.goto('/VisitLog');
        }
    }
}

export class add {
    constructor(page, data) {
        let form = new FormManager(page.querySelector('form'));
        if (data && data.selects)
            form.loadSelects(data.selects);

        form.submit = async newData => {
            await Ajax.VisitLog.insert(newData);
            pageManager.goto('/VisitLog');
        }
    }
}
